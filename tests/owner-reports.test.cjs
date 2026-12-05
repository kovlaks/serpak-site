const assert = require("node:assert/strict");
const { generateKeyPairSync } = require("node:crypto");
const { join } = require("node:path");
const { test } = require("node:test");
const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

const output = process.env.OWNER_REPORT_TEST_OUTPUT_DIR;
const { createOwnerSession, getOwnerAccessConfig } = require(join(output, "lib/owner-access.js"));
const { parseOwnerReport } = require(join(output, "lib/owner-report-schema.js"));
const { loadOwnerReport } = require(join(output, "lib/owner-reports.js"));
const { default: OwnerReport } = require(join(output, "app/pl/oferta/[offerId]/OwnerReport.js"));

const offer = "01U-1126";
const legacyOffer = "01U/1126";
const otherOffer = "02U-1126";
const oauthUrl = "https://oauth2.googleapis.com/token";
const sheetId = "fictional-Sheets_id-for-tests";
const sheetUrl = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values:batchGet`;
const ranges = ["Statistics!A1:H", "Viewings!A1:E", "Progress!A1:E", "Updates!A1:D"];
const redisUrl = "https://fictional.upstash.io";
const redisEnv = {
  UPSTASH_REDIS_REST_URL: redisUrl,
  UPSTASH_REDIS_REST_TOKEN: "test-redis-token",
};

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
    UPSTASH_REDIS_REST_URL: undefined,
    UPSTASH_REDIS_REST_TOKEN: undefined,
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

function session(route = offer, scope = "demo") {
  const config = getOwnerAccessConfig(route);
  assert.ok(config);
  return createOwnerSession(route, config, scope).value;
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
    ...redisEnv,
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

function isRedis(input) {
  return new URL(input).origin === redisUrl;
}

function respondToRedisProbe(options) {
  assert.equal(options.cache, "no-store");
  assert.equal(options.method, "POST");
  assert.equal(new Headers(options.headers).get("authorization"), `Bearer ${redisEnv.UPSTASH_REDIS_REST_TOKEN}`);
  const [command, , keyCount, , mode] = JSON.parse(options.body);
  assert.equal(command, "EVAL");
  assert.equal(Number(keyCount), 1);
  assert.equal(mode, "probe");
  return Response.json({ result: 1 });
}

function unexpectedFetch() {
  throw new Error("An unexpected upstream request was blocked by the test");
}

function mockGoogle(t, tabs, spreadsheetResponse = () => Response.json(batch(tabs))) {
  return t.mock.method(globalThis, "fetch", async (input, options) => {
    if (isRedis(input)) return respondToRedisProbe(options);

    const url = new URL(input);
    assert.equal(options.cache, "no-store");
    assert.equal(options.redirect, "error");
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
    return spreadsheetResponse();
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

test("legacy and mixed report sheets retain the same data and property isolation", () => {
  const tabs = workbook();
  const invalidIds = ["01u/1126", "01U /1126", "01U/1126 ", "01U-1126\n", "01U/11260", "01U_1126", "", 1126];
  for (const invalid of invalidIds) {
    assert.equal(parseOwnerReport(tabs, invalid), null);
  }

  for (const [id, marker] of [[offer, "selected"], [otherOffer, "other"], ...invalidIds.map((id) => [id, "invalid"])]) {
    tabs.Statistics.push([id, marker === "selected" ? 81 : 13]);
    tabs.Viewings.push([id, "2026-12-01", marker]);
    tabs.Progress.push([id, "preparation", "done", marker]);
    tabs.Updates.push([id, "2026-12-01", marker]);
  }

  const expectedReports = [parseOwnerReport(tabs, offer), parseOwnerReport(tabs, otherOffer)];
  for (const [report, expected, metric] of [[expectedReports[0], "selected", 81], [expectedReports[1], "other", 13]]) {
    assert.equal(report.statistics.olxViews, metric);
    assert.deepEqual(report.viewings.map(({ status }) => status), [expected]);
    assert.deepEqual(report.progress.map(({ note }) => note), [expected]);
    assert.deepEqual(report.updates.map(({ message }) => message), [expected]);
  }
  assert.deepEqual(parseOwnerReport(tabs, "03U-1126"), { statistics: null, viewings: [], progress: [], updates: [] });

  for (const rows of Object.values(tabs)) {
    rows[1][0] = legacyOffer;
    rows[2][0] = "02U/1126";
  }
  assert.deepEqual(parseOwnerReport(tabs, offer), expectedReports[0]);
  assert.deepEqual(parseOwnerReport(tabs, otherOffer), expectedReports[1]);

  tabs.Viewings[1][0] = offer;
  tabs.Progress[2][0] = otherOffer;
  assert.deepEqual(parseOwnerReport(tabs, legacyOffer), expectedReports[0]);
  assert.deepEqual(parseOwnerReport(tabs, otherOffer), expectedReports[1]);
});

test("equivalent IDs cannot bypass statistics or progress duplicate detection", () => {
  const tabs = workbook();
  tabs.Statistics.push([offer, 42], [legacyOffer, 51], [otherOffer, 99]);
  tabs.Progress.push(
    [legacyOffer, "publication", "done"],
    [offer, "publication", "current"],
    [otherOffer, "publication", "done"],
  );
  assert.equal(parseOwnerReport(tabs, offer).statistics, null);
  assert.deepEqual(parseOwnerReport(tabs, offer).progress, []);
  assert.equal(parseOwnerReport(tabs, otherOffer).statistics.olxViews, 99);
  assert.deepEqual(parseOwnerReport(tabs, otherOffer).progress, [
    { stageId: "publication", state: "done", note: null },
  ]);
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
  const fetch = t.mock.method(globalThis, "fetch", unexpectedFetch);
  const report = await loadOwnerReport(offer, session());
  assert.equal(report.kind, "demo");
  assert.equal(typeof report.data.statistics.olxViews, "number");
  assert.equal(typeof report.data.statistics.otodomViews, "number");
  assert.equal(fetch.mock.callCount(), 0);
});

test("does not contact Redis or Google without a valid PIN session for the requested property", async (t) => {
  configure(t, sheetEnv());
  const fetch = t.mock.method(globalThis, "fetch", unexpectedFetch);
  for (const token of [undefined, "invalid", session(otherOffer, "sheet")]) {
    assert.deepEqual(await loadOwnerReport(offer, token), { kind: "unauthenticated" });
  }
  assert.deepEqual(await loadOwnerReport(legacyOffer, session()), { kind: "unauthenticated" });
  assert.deepEqual(await loadOwnerReport(otherOffer, session()), { kind: "unauthenticated" });
  assert.equal(fetch.mock.callCount(), 0);
});

test("demo sessions cannot authorize confidential reporting after sheet mode is activated", async (t) => {
  configure(t, { ...sheetEnv(), NODE_ENV: "production" });
  const fetch = t.mock.method(globalThis, "fetch", unexpectedFetch);
  const demoToken = session();
  assert.deepEqual(await loadOwnerReport(offer, demoToken), { kind: "unavailable" });
  assert.deepEqual(await loadOwnerReport(offer, `sheet.${demoToken}`), { kind: "unauthenticated" });
  assert.equal(fetch.mock.callCount(), 0);
});

test("production probes Redis before each fresh Sheets read and excludes other properties", async (t) => {
  configure(t, { ...sheetEnv(), NODE_ENV: "production" });
  const tabs = workbook();
  tabs.Statistics.push([legacyOffer, 415, "", 0], [otherOffer, 999, 999, 999]);
  tabs.Updates.push([otherOffer, "2026-12-01", "Private data for another property"]);
  const fetch = mockGoogle(t, tabs);
  const token = session(offer, "sheet");

  const first = await loadOwnerReport(offer, token);
  assert.equal(first.kind, "sheet");
  assert.equal(first.data.statistics.olxViews, 415);
  assert.equal(first.data.statistics.otodomViews, null);
  assert.equal(first.data.statistics.inquiries, 0);
  assert.equal(first.data.statistics.updatedAt, null);
  assert.deepEqual(first.data.updates, []);

  tabs.Statistics[1] = [offer, 416, "", 0];
  const second = await loadOwnerReport(offer, token);
  assert.equal(second.kind, "sheet");
  assert.equal(second.data.statistics.olxViews, 416);
  assert.deepEqual(
    fetch.mock.calls.map(({ arguments: [url] }) => isRedis(url) ? redisUrl : String(url).split("?")[0]),
    [redisUrl, oauthUrl, sheetUrl, redisUrl, oauthUrl, sheetUrl],
  );
});

test("an empty sheet report contains no demo dates, metrics, or activity", async (t) => {
  configure(t, sheetEnv());
  const tabs = workbook();
  tabs.Statistics.push([otherOffer, 62]);
  mockGoogle(t, tabs);
  assert.deepEqual(await loadOwnerReport(offer, session(offer, "sheet")), {
    kind: "sheet",
    data: { statistics: null, viewings: [], progress: [], updates: [] },
  });
});

test("missing or malformed credentials yield an unavailable report without contacting Google", async (t) => {
  configure(t, { ...redisEnv, OWNER_REPORTS_MODE: "sheet", OWNER_REPORTS_SHEET_ID: sheetId });
  const fetch = t.mock.method(globalThis, "fetch", async (url, options) =>
    isRedis(url) ? respondToRedisProbe(options) : unexpectedFetch());
  const token = session(offer, "sheet");
  assert.deepEqual(await loadOwnerReport(offer, token), { kind: "unavailable" });
  process.env.OWNER_REPORTS_GOOGLE_CREDENTIALS = "{invalid";
  assert.deepEqual(await loadOwnerReport(offer, token), { kind: "unavailable" });
  delete process.env.OWNER_REPORTS_SHEET_ID;
  process.env.OWNER_REPORTS_GOOGLE_CREDENTIALS = sheetEnv().OWNER_REPORTS_GOOGLE_CREDENTIALS;
  assert.deepEqual(await loadOwnerReport(offer, token), { kind: "unavailable" });
  assert.ok(fetch.mock.calls.every(({ arguments: [url] }) => isRedis(url)));
});

test("Google failures yield a neutral unavailable result with no demo data or private errors", async (t) => {
  configure(t, sheetEnv());
  const token = session(offer, "sheet");
  const fetch = t.mock.method(globalThis, "fetch", async (url, options) => {
    if (isRedis(url)) return respondToRedisProbe(options);
    throw new Error("Private Google request diagnostics");
  });
  assert.deepEqual(await loadOwnerReport(offer, token), { kind: "unavailable" });
  assert.equal(fetch.mock.callCount(), 2);

  fetch.mock.mockImplementation(async (url, options) => {
    if (isRedis(url)) return respondToRedisProbe(options);
    if (String(url) === oauthUrl) return Response.json({ access_token: "test-token" });
    return new Response("Private Google API details", { status: 403 });
  });
  assert.deepEqual(await loadOwnerReport(offer, token), { kind: "unavailable" });
});

test("sheet mode never falls back to demo for a malformed sheet", async (t) => {
  configure(t, sheetEnv());
  const tabs = workbook();
  tabs.Statistics[0].pop();
  mockGoogle(t, tabs);
  assert.deepEqual(await loadOwnerReport(offer, session(offer, "sheet")), { kind: "unavailable" });
});

test("rejects mismatched or malformed Google Sheets API ranges", async (t) => {
  configure(t, sheetEnv());
  const tabs = workbook();
  const apiData = batch(tabs);
  mockGoogle(t, tabs, () => Response.json(apiData));
  const token = session(offer, "sheet");

  apiData.valueRanges[0].range = "Unexpected!A1:H1000";
  assert.deepEqual(await loadOwnerReport(offer, token), { kind: "unavailable" });
  apiData.valueRanges[0].range = "Statistics!A1:H1000";
  apiData.valueRanges[0].majorDimension = "COLUMNS";
  assert.deepEqual(await loadOwnerReport(offer, token), { kind: "unavailable" });
});

test("production never contacts Google when Redis is missing or unavailable", async (t) => {
  configure(t, { ...sheetEnv(), NODE_ENV: "production", UPSTASH_REDIS_REST_TOKEN: undefined });
  const fetch = t.mock.method(globalThis, "fetch", unexpectedFetch);
  const token = session(offer, "sheet");
  assert.deepEqual(await loadOwnerReport(offer, token), { kind: "unavailable" });
  assert.equal(fetch.mock.callCount(), 0);

  process.env.UPSTASH_REDIS_REST_TOKEN = redisEnv.UPSTASH_REDIS_REST_TOKEN;
  fetch.mock.mockImplementation(async (url) => {
    assert.ok(isRedis(url));
    return Response.json({ error: "Private Redis diagnostics" }, { status: 503 });
  });
  assert.deepEqual(await loadOwnerReport(offer, token), { kind: "unavailable" });
  assert.deepEqual(fetch.mock.calls.map(({ arguments: [url] }) => new URL(url).origin), [redisUrl]);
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
  assert.equal(html.match(/&lt;img src=x onerror=&quot;alert\(1\)&quot;&gt;/g)?.length, 3);
  assert.match(html, /&lt;script&gt;alert\(2\)&lt;\/script&gt;/);
});

test("owner report combines only known listing views and keeps confirmed zeros", () => {
  const cases = [
    { olx: 370, otodom: 24, expected: "394" },
    { olx: 370, otodom: null, expected: "370", source: "OLX" },
    { olx: null, otodom: 24, expected: "24", source: "Otodom" },
    { olx: null, otodom: null, expected: "Brak danych" },
    { olx: 0, otodom: 0, expected: "0" },
    { olx: 0, otodom: null, expected: "0", source: "OLX" },
    { olx: null, otodom: 0, expected: "0", source: "Otodom" },
    { olx: Number.MAX_SAFE_INTEGER, otodom: 2, expected: new Intl.NumberFormat("pl-PL").format(9007199254740993n) },
  ];

  for (const { olx, otodom, expected, source } of cases) {
    const tabs = workbook();
    tabs.Statistics.push([offer, olx, otodom, 8, 6, 4]);
    const data = parseOwnerReport(tabs, offer);
    const html = renderToStaticMarkup(createElement(OwnerReport, { data, isDemo: false }));
    const metric = html.match(/<dt>Wyświetlenia ogłoszeń<\/dt><dd[^>]*>(.*?)<\/dd>/u);
    assert.ok(metric, "combined listing views are rendered");
    assert.equal(metric[1].replace(/<span.*?<\/span>/u, ""), expected);
    if (source) assert.match(metric[1], new RegExp(`Dostępne źródło: ${source}<`));
    else assert.doesNotMatch(metric[1], /Dostępne źródło/);
    assert.doesNotMatch(html, /Wyświetlenia na (?:OLX|Otodom)/);
    assert.match(html, /<dt>Zapytania<\/dt><dd[^>]*>8<\/dd>/);
    assert.match(html, /<dt>Umówione prezentacje<\/dt><dd[^>]*>6<\/dd>/);
    assert.match(html, /<dt>Odbyte prezentacje<\/dt><dd[^>]*>4<\/dd>/);
  }

  const html = renderToStaticMarkup(createElement(OwnerReport, { data: parseOwnerReport(workbook(), offer), isDemo: false }));
  assert.match(html, /<dt>Wyświetlenia ogłoszeń<\/dt><dd[^>]*>Brak danych<\/dd>/);
  assert.match(html, /Brak udostępnionych statystyk\./);
});

test("report accordions preserve viewings and updates without rendering historical progress", () => {
  const tabs = workbook();
  tabs.Viewings.push([offer, "2026-12-01", "Odbyta", "Notatka z prezentacji"]);
  tabs.Progress.push([offer, "preparation", "done", "Archiwalny etap przygotowania"]);
  tabs.Updates.push([offer, "2026-12-02", "Wiadomość po prezentacji"]);
  const data = parseOwnerReport(tabs, offer);
  assert.equal(data.progress[0].note, "Archiwalny etap przygotowania");
  const html = renderToStaticMarkup(createElement(OwnerReport, { data, isDemo: false }));

  const accordions = [...html.matchAll(/<details([^>]*)>/g)].map(([, attributes]) => attributes);
  assert.equal(accordions.length, 4);
  for (const [index, id] of ["owner-report", "owner-statistics", "owner-viewings", "owner-updates"].entries()) {
    assert.match(accordions[index], new RegExp(` id="${id}"`));
    assert.doesNotMatch(accordions[index], /\sopen(?:[=\s]|$)/);
  }
  assert.match(html, /Notatka z prezentacji/);
  assert.match(html, /Wiadomość po prezentacji/);
  assert.doesNotMatch(html, /Postęp wynajmu|owner-progress|Archiwalny etap przygotowania/);

  const unavailable = renderToStaticMarkup(createElement(OwnerReport, { data: null, isDemo: false }));
  assert.match(unavailable, /Dane raportu są obecnie niedostępne\./);
  assert.deepEqual([...unavailable.matchAll(/<details([^>]*)>/g)].map(([, attributes]) => attributes), accordions);
});
