const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { once } = require("node:events");
const {
  cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, utimesSync, writeFileSync,
} = require("node:fs");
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
  reportingWorkbook,
  sheetsEnvironment,
} = require("./property-catalog-fixtures.cjs");

const root = resolve(__dirname, "..");
const existingPath = `/pl/oferta/${existingOffer}`;
const newPath = `/pl/oferta/${newOffer}`;
const mockPin = "032467";
const secondPin = "674230";
const firstUpdate = "Fikcyjna prywatna aktualizacja pierwszej oferty.";
const secondUpdate = "Fikcyjna prywatna aktualizacja drugiej oferty.";
const catalogPhotoUrl = "https://lh3.googleusercontent.com/d/test-pilot-catalog-photo";
const sanityPhoto = (digit, alt) => ({
  assetUrl: `https://cdn.sanity.io/images/e2iepzk2/production/${digit.repeat(40)}-800x600.jpg`,
  alt,
});
const firstPublicPhoto = sanityPhoto("a", "Pierwsze zdjęcie publiczne");
const secondPublicPhoto = sanityPhoto("b", "Drugie zdjęcie publiczne");
const firstOwnerPhoto = sanityPhoto("c", "Pierwsze zdjęcie dla właściciela");
const secondOwnerPhoto = sanityPhoto("d", "Drugie zdjęcie dla właściciela");

function catalogWithPilotPhoto() {
  const catalog = catalogWorkbook();
  catalog.Media.push([existingOffer, "photo", catalogPhotoUrl, "Zdjęcie katalogowe", 1]);
  return catalog;
}

async function reservePort() {
  const listener = createServer().listen(0, "127.0.0.1");
  await once(listener, "listening");
  const { port } = listener.address();
  await new Promise((resolve) => listener.close(resolve));
  return port;
}

async function startNext(t, { catalog, reports, sanity = [] }) {
  const buildDirectory = join(root, ".next");
  assert.ok(existsSync(join(buildDirectory, "BUILD_ID")), "Run npm run build before the route tests.");
  const scratch = mkdtempSync(join(tmpdir(), "serpak-catalog-routes-"));
  const scratchBuild = join(scratch, ".next");
  cpSync(buildDirectory, scratchBuild, { recursive: true, filter: (path) => path !== join(buildDirectory, "cache") });
  cpSync(join(root, "next.config.js"), join(scratch, "next.config.js"));
  symlinkSync(join(root, "node_modules"), join(scratch, "node_modules"), "dir");
  const workbookFile = join(scratch, "workbook.json");
  const redisFile = join(scratch, "redis-state");
  const sanityFile = join(scratch, "sanity-state.json");
  const sanityQueriesFile = join(scratch, "sanity-queries");
  const setWorkbooks = (nextCatalog, nextReports) => {
    writeFileSync(workbookFile, JSON.stringify({ catalog: nextCatalog, reports: nextReports }));
  };
  const setRedis = (state) => writeFileSync(redisFile, state);
  const setSanity = (documents) => writeFileSync(sanityFile, JSON.stringify(documents));
  const sanityQueries = () => readFileSync(sanityQueriesFile, "utf8").split("\n").filter(Boolean);
  const expireDataCache = () => {
    const fetchCache = join(scratchBuild, "cache", "fetch-cache");
    const old = new Date(Date.now() - 300_000);
    // Let Next exercise its normal stale-while-revalidate behavior without a multi-minute wait.
    for (const entry of readdirSync(fetchCache)) utimesSync(join(fetchCache, entry), old, old);
  };
  setWorkbooks(catalog, reports);
  setRedis("online");
  setSanity(sanity);
  writeFileSync(sanityQueriesFile, "");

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
    PROPERTY_CATALOG_TEST_SANITY_STATE: sanityFile,
    PROPERTY_CATALOG_TEST_SANITY_QUERIES: sanityQueriesFile,
    __NEXT_TEST_MAX_ISR_CACHE: "0",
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
    require.resolve("next/dist/bin/next"), "start", scratch, "-H", "127.0.0.1", "-p", String(port),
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
      return { origin, request, setWorkbooks, setRedis, setSanity, sanityQueries, expireDataCache };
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

function imageSources(html) {
  return [...html.matchAll(/<img\b[^>]*\ssrc="([^"]+)"/g)].map(([, src]) => decodeAttribute(src));
}

function publicImageSources(html) {
  const section = html.match(/<section aria-label="Zdjęcia nieruchomości">([^]*?)<\/section>/);
  assert.ok(section, "The existing Polish public gallery is present.");
  return imageSources(section[1]);
}

function ownerImageSources(html) {
  const section = html.match(/<section id="strefa-wlasciciela"[^]*?<\/main>/);
  assert.ok(section, "The existing Polish owner section is present.");
  return imageSources(section[0]);
}

function assertSanityImages(sources, photos) {
  assert.equal(sources.length, photos.length);
  for (const [index, source] of sources.entries()) {
    const url = new URL(source);
    assert.equal(url.origin + url.pathname, photos[index].assetUrl);
    assert.ok(url.searchParams.has("w"), "The Sanity CDN serves a sized image variant.");
  }
}

test("the built site serves active Sheets offers with property metadata and keeps owner material private", async (t) => {
  const catalog = catalogWorkbook();
  catalog.Properties[1][0] = "01U/1126";
  catalog.Media.push(
    ["06U-1226", "photo", "https://lh3.googleusercontent.com/d/test-route-photo", "Zdjęcie testowe", 1],
    ["06U-1226", "floorplan", "https://lh3.googleusercontent.com/d/test-route-plan", "Rzut testowy", 2],
  );
  const reports = reportingWorkbook();
  reports.Updates[1][0] = "01U/1126";
  const server = await startNext(t, { catalog, reports });
  const existing = await page(server, existingPath);
  const added = await page(server, newPath);

  for (const { response, html } of [existing, added]) {
    assert.equal(response.status, 200);
    assertPrivate(response);
    assert.match(html, /<meta name="robots" content="noindex, nofollow"\s*\/>/);
    assert.doesNotMatch(html, /fictional-(existing|new)-folder|Fikcyjna prywatna aktualizacja/);
  }
  assert.match(existing.html, /<title>ul\. Pieskowa Skała 15, Warszawa \| SERPAKOWSKI<\/title>/);
  assert.match(existing.html, /Oferta <span>01U-1126<\/span>/);
  assert.match(existing.html, /<meta name="description" content="Oferta 01U-1126\./);
  assert.match(existing.html, /name="offer_number"[^>]*value="01U-1126"/);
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
  for (const identifier of ["01U-1126", "01U/1126", " 01u/1126 "]) {
    const existing = await request(identifier);
    assert.equal(existing.status, 200, identifier);
    assert.deepEqual(await existing.json(), { youtubeVideoId: existingVideo });
  }
  for (const invalid of ["01U_1126", "01U--1126", "01U/11260", "01 U-1126", "01ſ-1126", "pl/oferta/01U-1126"]) {
    const response = await request(invalid);
    assert.equal(response.status, 400, invalid);
    assert.deepEqual(await response.json(), { error: "invalid_offer_number" });
  }
  const newCatalogOffer = await request(newOffer);
  assert.equal(newCatalogOffer.status, 404);
  assert.deepEqual(await newCatalogOffer.json(), { error: "offer_not_found" });
});

test("the pilot page renders independent published galleries across the existing owner PIN boundary", async (t) => {
  const publicPhotos = [firstPublicPhoto, secondPublicPhoto];
  const ownerPhotos = [firstOwnerPhoto, secondOwnerPhoto];
  const server = await startNext(t, {
    catalog: catalogWithPilotPhoto(),
    sanity: [{ propertyIdentifier: "01U/1126", publicPhotos, ownerPhotos }],
  });

  const otherProperty = await page(server, newPath);
  assert.equal(otherProperty.response.status, 200);
  assert.deepEqual(publicImageSources(otherProperty.html), []);
  assert.deepEqual(server.sanityQueries(), []);

  const signedOut = await page(server, existingPath);
  assert.equal(signedOut.response.status, 200);
  assertPrivate(signedOut.response);
  assert.match(signedOut.html, /name="pin"/);
  assertSanityImages(publicImageSources(signedOut.html), publicPhotos);
  assert.deepEqual(ownerImageSources(signedOut.html), []);
  assert.ok(ownerPhotos.every(({ assetUrl }) => !signedOut.html.includes(assetUrl)));
  assert.deepEqual(server.sanityQueries(), ["publicPhotos"]);

  const login = await signIn(server, existingPath, signedOut.html, mockPin);
  const session = login.headers.get("set-cookie");
  assert.ok(session?.startsWith("owner_session=sheet."));
  const cookie = session.split(";")[0];
  const signedIn = await page(server, existingPath, cookie);
  assertPrivate(signedIn.response);
  assertSanityImages(publicImageSources(signedIn.html), publicPhotos);
  assertSanityImages(ownerImageSources(signedIn.html), ownerPhotos);
  assert.deepEqual(server.sanityQueries(), ["publicPhotos", "ownerPhotos"]);

  const signedOutAgain = await page(server, existingPath);
  assert.deepEqual(ownerImageSources(signedOutAgain.html), []);
  assert.ok(ownerPhotos.every(({ assetUrl }) => !signedOutAgain.html.includes(assetUrl)));

  server.setSanity([{ propertyIdentifier: existingOffer, publicPhotos, ownerPhotos }]);
  const cached = await page(server, existingPath);
  assertSanityImages(publicImageSources(cached.html), publicPhotos);
  server.expireDataCache();
  for (let attempt = 0; attempt < 30 && server.sanityQueries().length < 4; attempt++) {
    await page(server, existingPath, cookie);
    await delay(50);
  }
  assert.deepEqual(server.sanityQueries().slice(2).sort(), ["ownerPhotos", "publicPhotos"]);
  const migrated = await page(server, existingPath, cookie);
  assertSanityImages(publicImageSources(migrated.html), publicPhotos);
  assertSanityImages(ownerImageSources(migrated.html), ownerPhotos);

  const reorderedPublic = [secondPublicPhoto, firstPublicPhoto];
  server.setSanity([{ propertyIdentifier: existingOffer, publicPhotos: reorderedPublic, ownerPhotos }]);
  server.expireDataCache();
  for (let attempt = 0; attempt < 30; attempt++) {
    const refreshed = await page(server, existingPath);
    if (publicImageSources(refreshed.html)[0]?.startsWith(secondPublicPhoto.assetUrl)) break;
    await delay(50);
  }
  const refreshed = await page(server, existingPath, cookie);
  assertSanityImages(publicImageSources(refreshed.html), reorderedPublic);
  assertSanityImages(ownerImageSources(refreshed.html), ownerPhotos);
});

for (const [description, publicPhotos, expectedSources] of [
  ["an upstream HTTP failure", "http-error", [catalogPhotoUrl]],
  ["a network failure", "network-error", [catalogPhotoUrl]],
  ["only invalid references", [{ assetUrl: null }, { assetUrl: "https://example.com/image.jpg" }], [catalogPhotoUrl]],
  ["an explicitly empty array", [], []],
  ["an unset field on a published document", null, []],
]) {
  test(`the pilot public gallery handles ${description}`, async (t) => {
    const server = await startNext(t, {
      catalog: catalogWithPilotPhoto(),
      sanity: [{ propertyIdentifier: existingOffer, publicPhotos, ownerPhotos: [firstOwnerPhoto] }],
    });
    const signedOut = await page(server, existingPath);
    assert.equal(signedOut.response.status, 200);
    assert.deepEqual(publicImageSources(signedOut.html), expectedSources);
    assert.deepEqual(ownerImageSources(signedOut.html), []);
    assert.deepEqual(server.sanityQueries(), ["publicPhotos"]);
  });
}

test("the pilot galleries fall back when no matching document or equivalent duplicates exist", async (t) => {
  for (const sanity of [
    [{ propertyIdentifier: newOffer, publicPhotos: [firstPublicPhoto], ownerPhotos: [firstOwnerPhoto] }],
    [
      { propertyIdentifier: "01U/1126", publicPhotos: [firstPublicPhoto], ownerPhotos: [firstOwnerPhoto] },
      { propertyIdentifier: existingOffer, publicPhotos: [secondPublicPhoto], ownerPhotos: [secondOwnerPhoto] },
    ],
  ]) {
    const server = await startNext(t, { catalog: catalogWithPilotPhoto(), sanity });
    const signedOut = await page(server, existingPath);
    const login = await signIn(server, existingPath, signedOut.html, mockPin);
    const session = login.headers.get("set-cookie");
    assert.ok(session?.startsWith("owner_session=sheet."));
    const signedIn = await page(server, existingPath, session.split(";")[0]);
    assert.deepEqual(publicImageSources(signedIn.html), [catalogPhotoUrl]);
    assert.deepEqual(ownerImageSources(signedIn.html), []);
    assert.deepEqual(server.sanityQueries(), ["publicPhotos", "ownerPhotos"]);
  }
});

test("the published empty public gallery survives a failed cache refresh", async (t) => {
  const server = await startNext(t, {
    catalog: catalogWithPilotPhoto(),
    sanity: [{ propertyIdentifier: existingOffer, publicPhotos: [] }],
  });
  assert.deepEqual(publicImageSources((await page(server, existingPath)).html), []);
  assert.deepEqual(server.sanityQueries(), ["publicPhotos"]);

  server.setSanity([{ propertyIdentifier: existingOffer, publicPhotos: "http-error" }]);
  server.expireDataCache();
  assert.deepEqual(publicImageSources((await page(server, existingPath)).html), []);
  for (let attempt = 0; attempt < 30 && server.sanityQueries().length < 2; attempt++) await delay(50);
  assert.deepEqual(server.sanityQueries(), ["publicPhotos", "publicPhotos"]);

  const afterFailedRefresh = await page(server, existingPath);
  assert.equal(afterFailedRefresh.response.status, 200);
  assert.deepEqual(publicImageSources(afterFailedRefresh.html), []);
});

test("an intentionally empty owner gallery does not empty the public gallery", async (t) => {
  const server = await startNext(t, {
    catalog: catalogWithPilotPhoto(),
    sanity: [{
      propertyIdentifier: existingOffer,
      publicPhotos: [firstPublicPhoto, { assetUrl: null }],
      ownerPhotos: [],
    }],
  });
  const signedOut = await page(server, existingPath);
  const login = await signIn(server, existingPath, signedOut.html, mockPin);
  const session = login.headers.get("set-cookie");
  assert.ok(session?.startsWith("owner_session=sheet."));
  const signedIn = await page(server, existingPath, session.split(";")[0]);
  assertSanityImages(publicImageSources(signedIn.html), [firstPublicPhoto]);
  assert.deepEqual(ownerImageSources(signedIn.html), []);
});
