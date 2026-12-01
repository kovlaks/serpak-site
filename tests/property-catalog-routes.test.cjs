const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { once } = require("node:events");
const { existsSync, mkdtempSync, rmSync, writeFileSync } = require("node:fs");
const { createServer } = require("node:net");
const { tmpdir } = require("node:os");
const { join, resolve } = require("node:path");
const { test } = require("node:test");
const { setTimeout: delay } = require("node:timers/promises");
const {
  catalogWorkbook,
  driveLinks,
  existingOffer,
  existingVideo,
  newOffer,
  redisUrl,
  sheetsEnvironment,
} = require("./property-catalog-fixtures.cjs");

const root = resolve(__dirname, "..");
const existingPath = `/pl/oferta/${existingOffer.replace("/", "-")}`;
const newPath = `/pl/oferta/${newOffer.replace("/", "-")}`;
const mockPin = "032467";
const secondPin = "674230";
const firstUpdate = "Fikcyjna prywatna aktualizacja pierwszej oferty.";
const secondUpdate = "Fikcyjna prywatna aktualizacja drugiej oferty.";

async function reservePort() {
  const listener = createServer().listen(0, "127.0.0.1");
  await once(listener, "listening");
  const { port } = listener.address();
  await new Promise((resolve) => listener.close(resolve));
  return port;
}

async function startNext(t, { catalog, reports }) {
  assert.ok(existsSync(join(root, ".next", "BUILD_ID")), "Run npm run build before the route tests.");
  const scratch = mkdtempSync(join(tmpdir(), "serpak-catalog-routes-"));
  const workbookFile = join(scratch, "workbook.json");
  const redisFile = join(scratch, "redis-state");
  const setWorkbooks = (nextCatalog, nextReports) => {
    writeFileSync(workbookFile, JSON.stringify({ catalog: nextCatalog, reports: nextReports }));
  };
  const setRedis = (state) => writeFileSync(redisFile, state);
  setWorkbooks(catalog, reports);
  setRedis("online");

  const port = await reservePort();
  const origin = `http://127.0.0.1:${port}`;
  const env = {
    ...process.env,
    ...sheetsEnvironment(),
    NODE_ENV: "production",
    NEXT_TELEMETRY_DISABLED: "1",
    PROPERTY_CATALOG_TEST_SERVER: "1",
    PROPERTY_CATALOG_TEST_WORKBOOK: workbookFile,
    PROPERTY_CATALOG_TEST_REDIS_STATE: redisFile,
    OWNER_REPORTS_MODE: "sheet",
    OWNER_SESSION_SECRET: "ab".repeat(32),
    OWNER_PIN_01U_1126: mockPin,
    OWNER_PIN_02U_1226: secondPin,
    OWNER_PIN_07U_1226: "bad-pin",
    OWNER_DRIVE_FOLDER_01U_1126: driveLinks.existing,
    OWNER_DRIVE_FOLDER_02U_1226: driveLinks.new,
    UPSTASH_REDIS_REST_URL: redisUrl,
    UPSTASH_REDIS_REST_TOKEN: "mock-redis-token",
  };
  delete env.OWNER_PIN_06U_1226;
  const next = spawn(process.execPath, [
    "--require", join(__dirname, "property-catalog-fixtures.cjs"),
    require.resolve("next/dist/bin/next"), "start", "-H", "127.0.0.1", "-p", String(port),
  ], { cwd: root, env });
  let logs = "";
  next.stdout.on("data", (chunk) => { logs += chunk; });
  next.stderr.on("data", (chunk) => { logs += chunk; });
  const exited = once(next, "exit");
  t.after(async () => {
    next.kill();
    try {
      await exited;
    } finally {
      rmSync(scratch, { recursive: true, force: true });
    }
  });

  async function request(path, options) {
    return fetch(new URL(path, origin), { ...options, redirect: "manual", signal: AbortSignal.timeout(5_000) });
  }
  for (let attempt = 0; attempt < 100 && next.exitCode === null; attempt++) {
    try {
      await request("/");
      return { origin, request, setWorkbooks, setRedis };
    } catch {
      await delay(100);
    }
  }
  assert.fail(`Production server did not start.\n${logs}`);
}

async function page(server, path, cookie) {
  const response = await server.request(path, { headers: cookie ? { cookie } : {} });
  const html = await response.text();
  return { response, html };
}

function assertPrivate(response) {
  assert.match(response.headers.get("cache-control") ?? "", /\bprivate\b/);
  assert.match(response.headers.get("cache-control") ?? "", /\bno-store\b/);
}

function decodeAttribute(value) {
  return value.replace(/&(?:amp|quot|lt|gt|#x27);/g, (entity) => ({
    "&amp;": "&",
    "&quot;": '"',
    "&lt;": "<",
    "&gt;": ">",
    "&#x27;": "'",
  })[entity]);
}

async function signIn(server, path, html, pin) {
  // Submit the server-rendered form as a browser would when JavaScript is disabled.
  const form = html.match(/<form\b[^>]*>[^]*?<\/form>/g)?.find((content) => content.includes('name="pin"'));
  assert.ok(form, "The owner form is present.");
  const fields = new FormData();
  for (const [input] of form.matchAll(/<input\b[^>]*>/g)) {
    const name = input.match(/\bname="(\$ACTION_[^"]+)"/)?.[1];
    if (name) fields.set(name, decodeAttribute(input.match(/\bvalue="([^"]*)"/)?.[1] ?? ""));
  }
  assert.ok([...fields.keys()].some((name) => name.startsWith("$ACTION_REF_")));
  fields.set("pin", pin);
  return server.request(path, { method: "POST", headers: { origin: server.origin }, body: fields });
}

test("the built site serves active Sheets offers with property metadata and keeps owner material private", async (t) => {
  const catalog = catalogWorkbook();
  catalog.Media.push(
    ["06U/1226", "photo", "https://lh3.googleusercontent.com/d/test-route-photo", "Zdjęcie testowe", 1],
    ["06U/1226", "floorplan", "https://lh3.googleusercontent.com/d/test-route-plan", "Rzut testowy", 2],
  );
  const server = await startNext(t, { catalog });
  const existing = await page(server, existingPath);
  const added = await page(server, newPath);

  for (const { response, html } of [existing, added]) {
    assert.equal(response.status, 200);
    assertPrivate(response);
    assert.match(html, /<meta name="robots" content="noindex, nofollow"\s*\/>/);
    assert.doesNotMatch(html, /fictional-(existing|new)-folder|Fikcyjna prywatna aktualizacja/);
  }
  assert.match(existing.html, /<title>ul\. Pieskowa Skała 15, Warszawa \| SERPAKOWSKI<\/title>/);
  assert.ok(existing.html.includes(`href="https://www.youtube.com/watch?v=${existingVideo}"`));
  assert.match(existing.html, /Odtwórz spacer wideo/);
  assert.match(added.html, /<title>ul\. Przykładowa 22, Gdańsk \| SERPAKOWSKI<\/title>/);
  assert.match(added.html, /<link rel="canonical" href="https:\/\/[^"]+\/pl\/oferta\/02U-1226"\s*\/>/);
  assert.match(added.html, /Zdjęcia w przygotowaniu/);
  assert.match(added.html, /Rzut w przygotowaniu/);
  assert.match(added.html, /Spacer wideo w przygotowaniu/);
  assert.doesNotMatch(added.html, /href="#spacer-wideo"/);

  for (const id of ["02u-1226", "02U%2F1226", "03U-1226", "04U-1226", "05U-1226", "99U-1226"]) {
    const invalid = await page(server, `/pl/oferta/${id}`);
    assert.equal(invalid.response.status, 404, id);
    assert.doesNotMatch(invalid.html, /Nieopublikowany adres|Zarchiwizowany adres|Pierwszy duplikat/);
  }

  for (const id of ["06U-1226", "07U-1226"]) {
    const unconfigured = await page(server, `/pl/oferta/${id}`);
    assert.equal(unconfigured.response.status, 200);
    assert.match(unconfigured.html, /Raport właściciela jest obecnie niedostępny/);
    assert.doesNotMatch(unconfigured.html, /name="pin"/);
    if (id === "06U-1226") {
      assert.match(unconfigured.html, /<img[^>]+src="https:\/\/lh3\.googleusercontent\.com\/d\/test-route-photo"[^>]+referrerPolicy="no-referrer"/);
      assert.match(unconfigured.html, /<img[^>]+src="https:\/\/lh3\.googleusercontent\.com\/d\/test-route-plan"[^>]+loading="lazy"[^>]+referrerPolicy="no-referrer"/);
    }
  }

  for (const [path, publicPage, pin, prefix, link, update, otherLink, otherUpdate] of [
    [existingPath, existing, mockPin, "01U-1126", driveLinks.existing, firstUpdate, driveLinks.new, secondUpdate],
    [newPath, added, secondPin, "02U-1226", driveLinks.new, secondUpdate, driveLinks.existing, firstUpdate],
  ]) {
    const login = await signIn(server, path, publicPage.html, pin);
    const session = login.headers.get("set-cookie");
    assert.ok(session?.startsWith("owner_session=sheet."), prefix);
    assert.ok(session.includes(`Path=${path}`));
    assert.match(session, /HttpOnly/);
    assert.match(session, /Secure/);
    const cookie = session.split(";")[0];
    const ownPage = await page(server, path, cookie);
    assert.equal(ownPage.response.status, 200);
    assertPrivate(ownPage.response);
    assert.ok(ownPage.html.includes(`href="${link}"`), prefix);
    assert.ok(ownPage.html.includes(update), prefix);
    assert.ok(!ownPage.html.includes(otherLink));
    assert.ok(!ownPage.html.includes(otherUpdate));
    const otherPage = await page(server, path === existingPath ? newPath : existingPath, cookie);
    assert.doesNotMatch(otherPage.html, /fictional-(existing|new)-folder|Fikcyjna prywatna aktualizacja/);
  }

  const newLogin = await signIn(server, newPath, added.html, secondPin);
  const newSession = newLogin.headers.get("set-cookie").split(";")[0];
  server.setWorkbooks(catalog, null);
  const failedReport = await page(server, newPath, newSession);
  assert.match(failedReport.html, /Dane raportu są obecnie niedostępne/);
  assert.ok(failedReport.html.includes(driveLinks.new));
  assert.doesNotMatch(failedReport.html, /Mock Google error|Raport demonstracyjny|Fikcyjna prywatna aktualizacja/);
  assertPrivate(failedReport.response);

  server.setRedis("offline");
  const failedLogin = await signIn(server, newPath, added.html, secondPin);
  assert.equal(failedLogin.headers.get("set-cookie"), null);
  assert.match(await failedLogin.text(), /Raport właściciela jest obecnie niedostępny/);
});

test("catalog outages hide property pages and preserve the Polish homepage video lookup", async (t) => {
  const server = await startNext(t, { catalog: null });
  const unavailable = await page(server, existingPath);
  assert.equal(unavailable.response.status, 404);
  assert.doesNotMatch(unavailable.html, /Mock Google error|mock-google-access-token|fictional-property-catalog-sheet/);
  const request = (offerNumber) => server.request("/api/property-video", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ offerNumber }),
  });
  const existing = await request(" 01u/1126 ");
  assert.equal(existing.status, 200);
  assert.deepEqual(await existing.json(), { youtubeVideoId: existingVideo });
  const newCatalogOffer = await request(newOffer);
  assert.equal(newCatalogOffer.status, 404);
  assert.deepEqual(await newCatalogOffer.json(), { error: "offer_not_found" });
});
