const assert = require("node:assert/strict");
const { join } = require("node:path");
const { test } = require("node:test");
const {
  catalogWorkbook,
  existingOffer,
  existingVideo,
  googleFetch,
  newOffer,
  oauthUrl,
  ranges,
  sheetBatch,
  sheetsEnvironment,
} = require("./property-catalog-fixtures.cjs");

const output = process.env.OWNER_REPORT_TEST_OUTPUT_DIR;
const catalogModule = join(output, "lib/property-catalog.js");
const {
  canonicalOfferIdFromRoute,
  parsePropertyCatalog,
} = require(join(output, "lib/property-catalog-schema.js"));
const {
  getPropertyRentalDates,
  getTenantAcquisition,
} = require(join(output, "lib/property-rental-milestones.js"));
const { getPropertyPublicPricing } = require(join(output, "lib/property-public-pricing.js"));

function configure(t, overwrites = {}) {
  const env = {
    ...sheetsEnvironment(),
    OWNER_REPORTS_MODE: undefined,
    PROPERTY_MEDIA_HOSTS: undefined,
    ...overwrites,
  };
  const previous = Object.entries(env).map(([name]) => [name, process.env[name]]);
  for (const [name, value] of Object.entries(env)) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
  delete require.cache[catalogModule];
  t.after(() => {
    for (const [name, value] of previous) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  });
  return require(catalogModule).getActiveProperty;
}

test("catalog requires all three exact headers in their original order", () => {
  for (const tab of ["Properties", "Media", "Features"]) {
    const workbook = catalogWorkbook();
    delete workbook[tab];
    assert.equal(parsePropertyCatalog(workbook), null);
    for (const alter of [
      (header) => header.slice(0, -1),
      (header) => [...header, "unexpected"],
      (header) => [...header].reverse(),
    ]) {
      const workbook = catalogWorkbook();
      workbook[tab][0] = alter(workbook[tab][0]);
      assert.equal(parsePropertyCatalog(workbook), null);
    }
  }
});

test("optional availability status supports legacy and new headers without hiding offers", () => {
  const workbook = catalogWorkbook();
  const old = parsePropertyCatalog(workbook);
  assert.equal(old.get(existingOffer).availabilityStatus, undefined);

  workbook.Properties[0].push("availabilityStatus");
  workbook.Properties[1][7] = "available";
  workbook.Properties[2][7] = "reserved";
  assert.equal(parsePropertyCatalog(workbook).get(existingOffer).availabilityStatus, "available");
  assert.equal(parsePropertyCatalog(workbook).get(newOffer).availabilityStatus, "reserved");

  workbook.Properties[1][7] = "signed";
  workbook.Properties[2][7] = "rented";
  assert.equal(parsePropertyCatalog(workbook).get(existingOffer).availabilityStatus, "signed");
  assert.equal(parsePropertyCatalog(workbook).get(newOffer).availabilityStatus, "rented");

  workbook.Properties[1][7] = "";
  workbook.Properties[2][7] = "unknown";
  assert.equal(parsePropertyCatalog(workbook).get(existingOffer).availabilityStatus, undefined);
  assert.equal(parsePropertyCatalog(workbook).get(newOffer).availabilityStatus, undefined);
  assert.equal(parsePropertyCatalog(workbook).get(newOffer).offerNumber, newOffer);

  workbook.Properties[0][7] = "incorrectHeader";
  assert.equal(parsePropertyCatalog(workbook), null);
});

test("public pricing uses the configured offer and its catalogue rent", () => {
  const rent = "3 250 zł / miesiąc (ostatnia oferta)";
  const pricing = getPropertyPublicPricing(existingOffer, rent);

  assert.deepEqual(pricing, {
    baseRent: 3250,
    administrativeCharge: 520,
    tenantCommission: 0,
    ownerPackage: { name: "Najem Split", href: "/pl/najem-split" },
  });
  assert.equal(pricing.baseRent + pricing.administrativeCharge, 3770);
  assert.equal(getPropertyPublicPricing(existingOffer, "3\u00a0600 zł").baseRent, 3600);
  assert.equal(getPropertyPublicPricing(newOffer, rent), undefined);
  assert.equal(getPropertyPublicPricing(existingOffer), undefined);
  assert.equal(getPropertyPublicPricing(existingOffer, "ok. 3 250 zł"), undefined);
});

test("tenant acquisition uses each property's validated calendar dates and Polish day labels", () => {
  const pilot = getPropertyRentalDates(existingOffer);
  assert.deepEqual(pilot, {
    brokerageAgreementSignedOn: "2026-11-11",
    tenantsFoundOn: "2026-11-17",
  });
  assert.equal(getTenantAcquisition(pilot).durationLabel, "Najemcy znalezieni w 6 dni");
  assert.equal(getTenantAcquisition(getPropertyRentalDates(newOffer)), null);

  function acquisition(start, end) {
    return getTenantAcquisition({ brokerageAgreementSignedOn: start, tenantsFoundOn: end });
  }
  assert.equal(acquisition("2026-11-11", "2026-11-11").durationLabel, "Najemcy znalezieni w 0 dni");
  assert.equal(acquisition("2026-11-11", "2026-11-12").durationLabel, "Najemcy znalezieni w 1 dzień");
  assert.equal(acquisition("2026-03-28", "2026-03-30").durationLabel, "Najemcy znalezieni w 2 dni");
  assert.equal(acquisition("2024-02-28", "2024-03-01").durationLabel, "Najemcy znalezieni w 2 dni");
  assert.equal(acquisition("2026-11-11", undefined), null);
  assert.equal(acquisition(undefined, "2026-11-17"), null);
  assert.equal(acquisition("2026-02-29", "2026-03-01"), null);
  assert.equal(acquisition("2026-11-11", "17.11.2026"), null);
  assert.equal(acquisition("2026-11-17", "2026-11-11"), null);
});

test("catalog batch read accepts eight-column Properties grid in live responses", async (t) => {
  const getActiveProperty = configure(t);
  const catalog = catalogWorkbook();
  catalog.Properties[0].push("availabilityStatus");
  catalog.Properties[1][7] = "available";
  const fetch = t.mock.method(globalThis, "fetch", async (url, options) => {
    if (String(url) === oauthUrl) return googleFetch(url, options, { catalog });
    const data = sheetBatch(catalog, ranges.catalog);
    data.valueRanges[0].range = "Properties!A1:H500";
    return Response.json(data);
  });
  assert.equal((await getActiveProperty(existingOffer)).availabilityStatus, "available");
  assert.equal(fetch.mock.callCount(), 2);
});

test("catalog publishes valid active records and rejects conflicting or invalid offer IDs", () => {
  const workbook = catalogWorkbook();
  workbook.Properties.push(
    ["08U-1226", "active", "Oferta i szkic", "Gdańsk", "Polska"],
    ["08U/1226", "draft", "Oferta i szkic", "Gdańsk", "Polska"],
    ["09U-1226", "active", "Inna wielkość liter", "Gdańsk", "Polska"],
    [" 09u/1226 ", "active", "Inna wielkość liter", "Gdańsk", "Polska"],
    ["10U-1226", "active", "", "Gdańsk", "Polska"],
    ["11U_1226", "active", "Nieprawidłowy identyfikator", "Gdańsk", "Polska"],
    ["12U-1226", "published", "Nieznany status", "Gdańsk", "Polska"],
  );
  const catalog = parsePropertyCatalog(workbook);
  const existing = catalog.get(existingOffer);
  assert.deepEqual(existing.location, {
    streetAddress: "ul. Pieskowa Skała 15",
    city: "Warszawa",
    country: "Polska",
  });
  assert.equal(existing.media.youtubeVideoId, existingVideo);
  assert.deepEqual(catalog.get(newOffer).features, [
    { label: "Powierzchnia", value: "45 m²" },
    { label: "Piętro", value: "2" },
  ]);
  assert.equal(catalog.get(newOffer).rent, "3 400 zł");
  assert.equal(catalog.get(newOffer).description, "Fikcyjna oferta.");
  assert.deepEqual([...catalog.keys()].sort(), [existingOffer, newOffer, "06U-1226", "07U-1226"].sort());
  assert.equal(canonicalOfferIdFromRoute(newOffer), newOffer);
  for (const invalid of ["02U/1226", "02u-1226", " 02U-1226", "02U-1226\n", "02U-12260", "02U%2F1226", ""]) {
    assert.ok(!canonicalOfferIdFromRoute(invalid), invalid);
  }
});

test("legacy and mixed catalog sheets produce the same canonical properties and preserve isolation", () => {
  const canonical = parsePropertyCatalog(catalogWorkbook());
  const legacy = catalogWorkbook();
  for (const [, ...rows] of Object.values(legacy)) {
    for (const row of rows) row[0] = row[0].replace("-", "/");
  }
  assert.deepEqual(parsePropertyCatalog(legacy), canonical);

  const mixed = catalogWorkbook();
  mixed.Properties[1][0] = "01U/1126";
  mixed.Properties[6][0] = "05U/1226";
  mixed.Features[1][0] = "02U/1226";
  assert.deepEqual(parsePropertyCatalog(mixed), canonical);
  assert.equal(canonical.has("05U-1226"), false);
  assert.equal(canonical.has("01U/1126"), false);
  assert.deepEqual(canonical.get(existingOffer).features, []);
  assert.equal(canonical.get(newOffer).media.youtubeVideoId, undefined);
});

test("catalog drops malformed media and features, keeping ordered public media and partial offers", () => {
  const workbook = catalogWorkbook();
  const firstPhoto = "https://lh3.googleusercontent.com/d/test-first";
  const nextPhoto = "https://lh3.googleusercontent.com/d/test-next";
  const floorPlan = "https://lh3.googleusercontent.com/d/test-floorplan";
  workbook.Media.push(
    [newOffer, "photo", nextPhoto, "Drugie zdjęcie", 3],
    [newOffer, "photo", firstPhoto, "Pierwsze zdjęcie", 1],
    [newOffer, "floorplan", floorPlan, "Rzut mieszkania", 2],
    [newOffer, "youtube", "https://www.youtube.com/watch?v=Xm7hcoBWiHQ", "", 4],
    [newOffer, "photo", "javascript:alert(1)", "Niebezpieczne zdjęcie", 5],
    [newOffer, "photo", "http://lh3.googleusercontent.com/d/insecure", "Niezabezpieczone zdjęcie", 6],
    [newOffer, "photo", "https://lh3.googleusercontent.com.example/d/invalid", "Podszywający się host", 7],
    [newOffer, "photo", "https://lh3.googleusercontent.com@cdn.example.com/d/invalid", "Dane logowania", 8],
    [newOffer, "photo", "https://drive.google.com/drive/folders/private", "Nieprawidłowe źródło", 9],
    [newOffer, "photo", "https://lh3.googleusercontent.com/d/no-alt-or-order", "", -1],
    [newOffer, "photo", "https://lh3.googleusercontent.com/unvalidated-path", "Błędna ścieżka", 10],
    [newOffer, "unknown", "https://lh3.googleusercontent.com/d/unknown", "Nieznany typ", 11],
    ["02u/1226", "photo", "https://lh3.googleusercontent.com/d/wrong-offer", "Błędny identyfikator", 12],
  );
  workbook.Features.push(
    [newOffer, "", "brakuje etykiety", 3],
    [newOffer, "Brak wartości", "", 4],
    [newOffer, "Błędna kolejność", "przykład", -1],
    [existingOffer, "Cecha innej oferty", "wartość", 3],
  );

  const catalog = parsePropertyCatalog(workbook);
  const property = catalog.get(newOffer);
  assert.equal(property.media.youtubeVideoId, undefined);
  assert.deepEqual(property.media.photos, [
    { url: firstPhoto, alt: "Pierwsze zdjęcie" },
    { url: nextPhoto, alt: "Drugie zdjęcie" },
  ]);
  assert.deepEqual(property.media.floorPlan, { url: floorPlan, alt: "Rzut mieszkania" });
  assert.deepEqual(property.features.map(({ label }) => label), ["Powierzchnia", "Piętro"]);
  const partial = catalog.get("06U-1226");
  assert.deepEqual(partial.media.photos, []);
  assert.equal(partial.media.floorPlan, undefined);
  assert.equal(partial.media.youtubeVideoId, undefined);
  assert.deepEqual(partial.features, []);
});

test("custom public media hosts must match exactly, and private Drive and Docs hosts are always excluded", (t) => {
  configure(t, {
    PROPERTY_MEDIA_HOSTS: " CDN.EXAMPLE.COM , *.other.example.com, docs.google.com, drive.google.com",
  });
  const catalog = catalogWorkbook();
  const approved = "https://cdn.example.com/photo.webp?variant=large";
  for (const [index, url] of [
    approved,
    "https://img.cdn.example.com/photo.webp",
    "https://img.other.example.com/photo.webp",
    "https://cdn.example.com:443/photo.webp",
    "https://cdn.example.com/photo.webp#fragment",
    "https://cdn.example.com/photo%ZZ.webp",
    "https://drive.google.com/drive/folders/fictional-private-folder",
    "https://docs.google.com/spreadsheets/d/fictional-private-workbook/edit",
  ].entries()) {
    catalog.Media.push([newOffer, "photo", url, "Zdjęcie", String(index)]);
  }
  assert.deepEqual(parsePropertyCatalog(catalog).get(newOffer).media.photos, [{ url: approved, alt: "Zdjęcie" }]);
});

test("catalog accepts Google responses clipped to the actual grid width", async (t) => {
  const getActiveProperty = configure(t);
  const catalog = catalogWorkbook();
  const fetch = t.mock.method(globalThis, "fetch", async (url, options) => {
    if (String(url) === oauthUrl) return googleFetch(url, options, { catalog });
    const data = sheetBatch(catalog, ranges.catalog);
    for (const [index, lastColumn] of ["G", "E", "D"].entries()) {
      data.valueRanges[index].range = `${["Properties", "Media", "Features"][index]}!A1:${lastColumn}500`;
    }
    return Response.json(data);
  });
  const property = await getActiveProperty(existingOffer);
  assert.equal(property.offerNumber, existingOffer);
  assert.equal(property.media.youtubeVideoId, existingVideo);
  assert.equal(fetch.mock.callCount(), 2);
});

test("runtime shares one catalog batch and refreshes after 30 seconds", async (t) => {
  const getActiveProperty = configure(t);
  let now = Date.now();
  t.mock.method(Date, "now", () => now);
  const catalog = catalogWorkbook();
  const fetch = t.mock.method(globalThis, "fetch", async (url, options) => googleFetch(url, options, { catalog }));
  for (const invalid of ["02U/1226", "02u-1226", "02U-1226\n"]) {
    assert.equal(await getActiveProperty(invalid), null);
  }
  assert.equal(fetch.mock.callCount(), 0);

  const [existing, added, missing] = await Promise.all([
    getActiveProperty(existingOffer),
    getActiveProperty(newOffer),
    getActiveProperty("20U-1226"),
  ]);
  assert.equal(existing.media.youtubeVideoId, existingVideo);
  assert.equal(added.offerNumber, newOffer);
  assert.equal(missing, null);
  assert.equal(fetch.mock.callCount(), 2);

  catalog.Properties[2][1] = "archived";
  catalog.Properties.push(["20U/1226", "active", "Nowy adres", "Gdańsk", "Polska"]);
  now += 29_999;
  assert.equal((await getActiveProperty(newOffer)).offerNumber, newOffer);
  assert.equal(await getActiveProperty("20U-1226"), null);
  assert.equal(fetch.mock.callCount(), 2);
  now += 1;
  assert.equal(await getActiveProperty(newOffer), null);
  assert.equal((await getActiveProperty("20U-1226")).offerNumber, "20U-1226");
  assert.equal(fetch.mock.callCount(), 4);
});

test("an expired catalog fails closed and retries after a five-second failure cache", async (t) => {
  const getActiveProperty = configure(t, { OWNER_REPORTS_MODE: "sheet" });
  const catalog = catalogWorkbook();
  let now = Date.now();
  t.mock.method(Date, "now", () => now);
  const fetch = t.mock.method(globalThis, "fetch", async (url, options) => googleFetch(url, options, { catalog }));
  assert.equal((await getActiveProperty(existingOffer)).offerNumber, existingOffer);
  now += 30_000;

  fetch.mock.mockImplementation(async (url, options) => {
    if (String(url) === oauthUrl) return googleFetch(url, options, { catalog });
    throw new Error("Confidential Google failure diagnostics");
  });
  assert.equal(await getActiveProperty(existingOffer), null);
  now += 4_999;
  assert.equal(await getActiveProperty(newOffer), null);
  assert.equal(fetch.mock.callCount(), 4);

  fetch.mock.mockImplementation(async (url, options) => googleFetch(url, options, { catalog }));
  now += 1;
  assert.equal((await getActiveProperty(existingOffer)).offerNumber, existingOffer);
  assert.equal(fetch.mock.callCount(), 6);
});

test("mistyped Sheets ranges and missing service configuration produce no public properties", async (t) => {
  let getActiveProperty = configure(t, { OWNER_REPORTS_GOOGLE_CREDENTIALS: undefined });
  const catalog = catalogWorkbook();
  const fetch = t.mock.method(globalThis, "fetch", async (url, options) => {
    if (String(url) === oauthUrl) return googleFetch(url, options, { catalog });
    const response = sheetBatch(catalog, ranges.catalog);
    response.valueRanges[2].range = "Confidential!A1:E1000";
    return Response.json(response);
  });
  assert.equal(await getActiveProperty(existingOffer), null);
  assert.equal(fetch.mock.callCount(), 0);

  process.env.OWNER_REPORTS_GOOGLE_CREDENTIALS = sheetsEnvironment().OWNER_REPORTS_GOOGLE_CREDENTIALS;
  delete require.cache[catalogModule];
  getActiveProperty = require(catalogModule).getActiveProperty;
  assert.equal(await getActiveProperty(existingOffer), null);
  assert.equal(fetch.mock.callCount(), 2);
});
