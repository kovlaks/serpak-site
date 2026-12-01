const assert = require("node:assert/strict");
const { generateKeyPairSync } = require("node:crypto");
const { join } = require("node:path");
const { test } = require("node:test");
const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

const output = process.env.OWNER_REPORT_TEST_OUTPUT_DIR;
const { createOwnerSession, getOwnerAccessConfig } = require(join(output, "lib/owner-access.js"));
const { isCanonicalOfferId, parseOwnerReport } = require(join(output, "lib/owner-report-schema.js"));
const { loadOwnerReport } = require(join(output, "lib/owner-reports.js"));
const { default: OwnerReport } = require(join(output, "app/pl/oferta/[offerId]/OwnerReport.js"));

const offer = "01U/1126";
const routeOffer = "01U-1126";
const otherOffer = "02U/1126";
const otherRouteOffer = "02U-1126";
const oauthUrl = "https://oauth2.googleapis.com/token";
const sheetId = "fictional-Sheets_id-for-tests";
const sheetUrl = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values:batchGet`;
const ranges = ["Statistics!A1:H", "Viewings!A1:E", "Progress!A1:E", "Updates!A1:D"];

function workbook() {
  return {
    Statistics: [[
      "offerId", "olxViews", "otodomViews", "inquiries", "scheduledViewings", "completedViewings", "updatedAt",
    ]],
    Viewings: [["offerId", "date", "status", "feedback"]],
    Progress: [["offerId", "stageId", "state", "note"]],
    Updates: [["offerId", "date", "message"]],
  };
}

function configure(t, overwrites = {}) {
  const env = {
    NODE_ENV: "test",
    OWNER_SESSION_SECRET: "ab".repeat(32),
    OWNER_PIN_01U_1126: "012345",
    OWNER_PIN_02U_1126: "543210",
    OWNER_REPORTS_MODE: undefined,
    OWNER_REPORTS_SHEET_ID: undefined,
    OWNER_REPORTS_GOOGLE_CREDENTIALS: undefined,
    ...overwrites,
  };
  const previous = Object.entries(env).map(([name]) => [name, process.env[name]]);
  for (const [name, value] of Object.entries(env)) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
  t.after(() => {
    for (const [name, value] of previous) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  });
}

function session(route = routeOffer) {
  const config = getOwnerAccessConfig(route);
  assert.ok(config);
  return createOwnerSession(route, config).value;
}

let testCredentials;
function sheetEnv() {
  if (!testCredentials) {
    const { privateKey } = generateKeyPairSync("rsa", {
      modulusLength: 2048,
      privateKeyEncoding: { type: "pkcs8", format: "pem" },
      publicKeyEncoding: { type: "spki", format: "pem" },
    });
    testCredentials = JSON.stringify({
      type: "service_account",
      client_email: "owner-reports@example.iam.gserviceaccount.com",
      private_key: privateKey,
      token_uri: oauthUrl,
    });
  }
  return {
    OWNER_REPORTS_MODE: "sheet",
    OWNER_REPORTS_SHEET_ID: sheetId,
    OWNER_REPORTS_GOOGLE_CREDENTIALS: testCredentials,
  };
}

function batch(tabs) {
  return {
    spreadsheetId: sheetId,
    valueRanges: ranges.map((range) => ({
      range: `${range}1000`,
      majorDimension: "ROWS",
      values: tabs[range.split("!")[0]],
    })),
  };
}

function blockGoogle(t) {
  return t.mock.method(globalThis, "fetch", async () => {
    throw new Error("An unexpected Google request was blocked by the test");
  });
}

function mockGoogle(t, tabs) {
  return t.mock.method(globalThis, "fetch", async (input, options) => {
    const url = new URL(input);
    assert.equal(options.cache, "no-store");
    if (url.href === oauthUrl) {
      assert.equal(options.method, "POST");
      const assertion = new URLSearchParams(options.body).get("assertion");
      assert.ok(assertion);
      const claims = JSON.parse(Buffer.from(assertion.split(".")[1], "base64url").toString());
      assert.equal(claims.aud, oauthUrl);
      assert.equal(claims.scope, "https://www.googleapis.com/auth/spreadsheets.readonly");
      return Response.json({ access_token: "test-token", token_type: "Bearer", expires_in: 3600 });
    }
    assert.equal(url.origin + url.pathname, sheetUrl);
    assert.deepEqual(url.searchParams.getAll("ranges").map((range) => range.replaceAll("'", "")), ranges);
    assert.equal(url.searchParams.get("valueRenderOption"), "UNFORMATTED_VALUE");
    assert.equal(new Headers(options.headers).get("authorization"), "Bearer test-token");
    return Response.json(batch(tabs));
  });
}

test("parses exact sheet headers, dates, distinct counters, and ordered owner records", () => {
  const tabs = workbook();
  tabs.Statistics.push([offer, 42, "16", 0, "", 1, "2028-02-29"]);
  tabs.Viewings.push([offer, "2028-03-05", "Zaplanowana"], [offer, "2028-02-29", "Odbyta", "Krótka uwaga."]);
  tabs.Progress.push([offer, "agreement", "pending"], [offer, "publication", "done", "Opublikowano."]);
  tabs.Updates.push([offer, "2028-02-23", "Pierwsza aktualizacja."], [offer, "2028-02-29", "Druga aktualizacja."]);

  assert.deepEqual(parseOwnerReport(tabs, offer), {
    statistics: { olxViews: 42, otodomViews: 16, inquiries: 0, scheduledViewings: null, completedViewings: 1, updatedAt: "2028-02-29" },
    viewings: [
      { date: "2028-02-29", status: "Odbyta", feedback: "Krótka uwaga." },
      { date: "2028-03-05", status: "Zaplanowana", feedback: null },
    ],
    progress: [
      { stageId: "publication", state: "done", note: "Opublikowano." },
      { stageId: "agreement", state: "pending", note: null },
    ],
    updates: [
      { date: "2028-02-29", message: "Druga aktualizacja." },
      { date: "2028-02-23", message: "Pierwsza aktualizacja." },
    ],
  });
});

test("rejects malformed or negative metrics, invalid dates, unknown stages and states", () => {
  for (const metric of [-1, 0.5, Number.MAX_SAFE_INTEGER + 1, "no value", "1e3", true]) {
    const tabs = workbook();
    tabs.Statistics.push([offer, metric, 55]);
    assert.equal(parseOwnerReport(tabs, offer).statistics, null);
  }

  const tabs = workbook();
  tabs.Statistics.push([offer, 11, 55, 1, 0, 0, "2026-02-29"]);
  tabs.Viewings.push([offer, "2028-04-31", "Odbyta"], [offer, "2028-4-01", "Odbyta"], [offer, "2028-03-05"]);
  tabs.Progress.push([offer, "unknown", "done"], [offer, "publication", "future"]);
  tabs.Updates.push([offer, "21.02.2028", "Błędna data."], [offer, "2028-02-21", ""]);
  assert.deepEqual(parseOwnerReport(tabs, offer), { statistics: null, viewings: [], progress: [], updates: [] });
});

test("rejects missing and malformed headers or tabs", () => {
  const missingColumn = workbook();
  missingColumn.Statistics[0].pop();
  assert.equal(parseOwnerReport(missingColumn, offer), null);

  const extraColumn = workbook();
  extraColumn.Updates[0].push("unexpected");
  assert.equal(parseOwnerReport(extraColumn, offer), null);

  const reordered = workbook();
  reordered.Progress[0] = ["offerId", "state", "stageId", "note"];
  assert.equal(parseOwnerReport(reordered, offer), null);

  const missingTab = workbook();
  delete missingTab.Viewings;
  assert.equal(parseOwnerReport(missingTab, offer), null);
});

test("accepts canonical offer IDs only and filters all four tabs exactly", () => {
  const tabs = workbook();
  for (const invalid of [routeOffer, "01u/1126", "01U /1126", "01U/1126 ", "01U/1126\n", "01U/11260", "", 1126]) {
    assert.equal(isCanonicalOfferId(invalid), false);
    assert.equal(parseOwnerReport(tabs, invalid), null);
  }
  assert.equal(isCanonicalOfferId(offer), true);

  for (const [id, marker] of [[offer, "selected"], [otherOffer, "other"], [routeOffer, "slug"]]) {
    tabs.Statistics.push([id, marker === "selected" ? 81 : 13]);
    tabs.Viewings.push([id, "2026-12-01", marker]);
    tabs.Progress.push([id, "preparation", "done", marker]);
    tabs.Updates.push([id, "2026-12-01", marker]);
  }

  for (const [id, expected, metric] of [[offer, "selected", 81], [otherOffer, "other", 13]]) {
    const report = parseOwnerReport(tabs, id);
    assert.equal(report.statistics.olxViews, metric);
    assert.deepEqual(report.viewings.map(({ status }) => status), [expected]);
    assert.deepEqual(report.progress.map(({ note }) => note), [expected]);
    assert.deepEqual(report.updates.map(({ message }) => message), [expected]);
  }
  assert.deepEqual(parseOwnerReport(tabs, "03U/1126"), { statistics: null, viewings: [], progress: [], updates: [] });
});

test("limits long text and the number of records while retaining recent dates", () => {
  const tabs = workbook();
  for (let day = 1; day <= 60; day++) {
    const date = new Date(Date.UTC(2026, 0, day)).toISOString().slice(0, 10);
    tabs.Viewings.push([offer, date, "Odbyta"]);
    tabs.Updates.push([offer, date, "Aktualizacja"]);
  }
  tabs.Viewings.push([offer, "2026-03-03", "x".repeat(81)]);
  tabs.Updates.push([offer, "2026-03-03", "x".repeat(501)]);
  const report = parseOwnerReport(tabs, offer);
  assert.equal(report.viewings.length, 50);
  assert.equal(report.viewings[0].date, "2026-01-11");
  assert.equal(report.viewings.at(-1).date, "2026-03-01");
  assert.equal(report.updates.length, 50);
  assert.equal(report.updates[0].date, "2026-03-01");
  assert.equal(report.updates.at(-1).date, "2026-01-11");
});

test("defaults to demo for an authenticated owner without Google configuration", async (t) => {
  configure(t);
  const fetch = blockGoogle(t);
  const report = await loadOwnerReport(routeOffer, session());
  assert.equal(report.kind, "demo");
  assert.equal(typeof report.data.statistics.olxViews, "number");
  assert.equal(typeof report.data.statistics.otodomViews, "number");
  assert.equal(fetch.mock.callCount(), 0);
});

test("does not contact Google without a valid PIN session for the requested property", async (t) => {
  configure(t, sheetEnv());
  const fetch = blockGoogle(t);
  for (const token of [undefined, "invalid", session(otherRouteOffer)]) {
    assert.deepEqual(await loadOwnerReport(routeOffer, token), { kind: "unauthenticated" });
  }
  assert.deepEqual(await loadOwnerReport(offer, session()), { kind: "unauthenticated" });
  assert.deepEqual(await loadOwnerReport(otherRouteOffer, session()), { kind: "unauthenticated" });
  assert.equal(fetch.mock.callCount(), 0);
});

test("loads fresh sheet reads with read-only scope and excludes other properties", async (t) => {
  configure(t, sheetEnv());
  const tabs = workbook();
  tabs.Statistics.push([offer, 415, "", 0], [otherOffer, 999, 999, 999]);
  tabs.Updates.push([otherOffer, "2026-12-01", "Private data for another property"]);
  const fetch = mockGoogle(t, tabs);
  const token = session();

  const first = await loadOwnerReport(routeOffer, token);
  assert.equal(first.kind, "sheet");
  assert.equal(first.data.statistics.olxViews, 415);
  assert.equal(first.data.statistics.otodomViews, null);
  assert.equal(first.data.statistics.inquiries, 0);
  assert.equal(first.data.statistics.updatedAt, null);
  assert.deepEqual(first.data.updates, []);

  tabs.Statistics[1][1] = 416;
  const second = await loadOwnerReport(routeOffer, token);
  assert.equal(second.kind, "sheet");
  assert.equal(second.data.statistics.olxViews, 416);
  const sheetReads = fetch.mock.calls.filter(({ arguments: [url] }) => String(url).startsWith(sheetUrl));
  assert.equal(sheetReads.length, 2);
});

test("an empty sheet report contains no demo dates, metrics, or activity", async (t) => {
  configure(t, sheetEnv());
  const tabs = workbook();
  tabs.Statistics.push([otherOffer, 62]);
  mockGoogle(t, tabs);
  assert.deepEqual(await loadOwnerReport(routeOffer, session()), {
    kind: "sheet",
    data: { statistics: null, viewings: [], progress: [], updates: [] },
  });
});

test("missing or malformed credentials yield an unavailable report without fetching or falling back", async (t) => {
  configure(t, { OWNER_REPORTS_MODE: "sheet", OWNER_REPORTS_SHEET_ID: sheetId });
  const fetch = blockGoogle(t);
  const token = session();
  assert.deepEqual(await loadOwnerReport(routeOffer, token), { kind: "unavailable" });
  process.env.OWNER_REPORTS_GOOGLE_CREDENTIALS = "{invalid";
  assert.deepEqual(await loadOwnerReport(routeOffer, token), { kind: "unavailable" });
  delete process.env.OWNER_REPORTS_SHEET_ID;
  process.env.OWNER_REPORTS_GOOGLE_CREDENTIALS = sheetEnv().OWNER_REPORTS_GOOGLE_CREDENTIALS;
  assert.deepEqual(await loadOwnerReport(routeOffer, token), { kind: "unavailable" });
  assert.equal(fetch.mock.callCount(), 0);
});

test("Google failures yield a neutral unavailable result with no demo data or private errors", async (t) => {
  configure(t, sheetEnv());
  const fetch = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Private Google request diagnostics");
  });
  const token = session();
  assert.deepEqual(await loadOwnerReport(routeOffer, token), { kind: "unavailable" });
  assert.equal(fetch.mock.callCount(), 1);

  fetch.mock.mockImplementation(async (url) => String(url) === oauthUrl
    ? Response.json({ access_token: "test-token", token_type: "Bearer", expires_in: 3600 })
    : new Response("Private Google API details", { status: 403 }));
  assert.deepEqual(await loadOwnerReport(routeOffer, token), { kind: "unavailable" });
});

test("sheet mode never falls back to demo for a malformed sheet", async (t) => {
  configure(t, sheetEnv());
  const tabs = workbook();
  tabs.Statistics[0].pop();
  mockGoogle(t, tabs);
  assert.deepEqual(await loadOwnerReport(routeOffer, session()), { kind: "unavailable" });
});

test("production does not fetch sheet reports before persistent PIN protection is available", async (t) => {
  configure(t, { ...sheetEnv(), NODE_ENV: "production" });
  const fetch = blockGoogle(t);
  assert.deepEqual(await loadOwnerReport(routeOffer, session()), { kind: "unavailable" });
  assert.equal(fetch.mock.callCount(), 0);
});

test("React renders untrusted spreadsheet text without creating HTML elements", () => {
  const tabs = workbook();
  const hostile = '<img src=x onerror="alert(1)"><script>alert(2)</script>';
  tabs.Viewings.push([offer, "2026-12-01", hostile, hostile]);
  tabs.Progress.push([offer, "preparation", "done", hostile]);
  tabs.Updates.push([offer, "2026-12-01", hostile]);
  const data = parseOwnerReport(tabs, offer);
  assert.ok(data);
  assert.equal(data.updates[0].message, hostile);
  const html = renderToStaticMarkup(createElement(OwnerReport, { data, isDemo: false }));
  assert.doesNotMatch(html, /<(?:script|img)\b/i);
  assert.equal(html.match(/&lt;img src=x onerror=&quot;alert\(1\)&quot;&gt;/g)?.length, 4);
  assert.match(html, /&lt;script&gt;alert\(2\)&lt;\/script&gt;/);
});
