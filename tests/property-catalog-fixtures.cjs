const assert = require("node:assert/strict");
const { generateKeyPairSync } = require("node:crypto");

const existingOffer = "01U-1126";
const newOffer = "02U-1226";
const existingVideo = "Xm7hcoBWiHQ";
const sheetId = "fictional-property-catalog-sheet";
const oauthUrl = "https://oauth2.googleapis.com/token";
const sheetUrl = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values:batchGet`;
const redisUrl = "https://fictional-property-catalog.upstash.io";
const sanityQueryUrl = "https://e2iepzk2.api.sanity.io/v2025-02-19/data/query/production";
const driveLinks = {
  existing: "https://drive.google.com/drive/folders/fictional-existing-folder",
  new: "https://drive.google.com/drive/folders/fictional-new-folder",
};
const ranges = {
  catalog: ["Properties!A1:H", "Media!A1:F", "Features!A1:E"],
  reports: ["Statistics!A1:H", "Viewings!A1:E", "Progress!A1:E", "Updates!A1:D"],
};

function catalogWorkbook() {
  return {
    Properties: [
      ["offerId", "status", "streetAddress", "city", "country", "rent", "description"],
      [existingOffer, "active", "ul. Pieskowa Skała 15", "Warszawa", "Polska"],
      [newOffer, "active", "ul. Przykładowa 22", "Gdańsk", "Polska", "3 400 zł", "Fikcyjna oferta."],
      ["03U-1226", "draft", "Nieopublikowany adres", "Gdańsk", "Polska"],
      ["04U-1226", "archived", "Zarchiwizowany adres", "Gdańsk", "Polska"],
      ["05U-1226", "active", "Pierwszy duplikat", "Gdańsk", "Polska"],
      ["05U-1226", "active", "Drugi duplikat", "Gdańsk", "Polska"],
      ["06U-1226", "active", "Oferta bez PIN-u", "Gdańsk", "Polska"],
      ["07U-1226", "active", "Oferta z nieprawidłowym PIN-em", "Gdańsk", "Polska"],
    ],
    Media: [
      ["offerId", "type", "urlOrVideoId", "altText", "displayOrder"],
      [existingOffer, "youtube", existingVideo, "", 1],
    ],
    Features: [
      ["offerId", "label", "value", "displayOrder"],
      [newOffer, "Piętro", "2", 2],
      [newOffer, "Powierzchnia", "45 m²", 1],
    ],
  };
}

function reportingWorkbook() {
  return {
    Statistics: [
      ["offerId", "olxViews", "otodomViews", "inquiries", "scheduledViewings", "completedViewings", "updatedAt"],
      [existingOffer, 123, 32, 3, 5, 4, "2026-12-01"],
      [newOffer, 456, 54, 7, 9, 8, "2026-12-01"],
    ],
    Viewings: [["offerId", "date", "status", "feedback"]],
    Progress: [["offerId", "stageId", "state", "note"]],
    Updates: [
      ["offerId", "date", "message"],
      [existingOffer, "2026-12-01", "Fikcyjna prywatna aktualizacja pierwszej oferty."],
      [newOffer, "2026-12-01", "Fikcyjna prywatna aktualizacja drugiej oferty."],
    ],
  };
}

let testCredentials;
function sheetsEnvironment() {
  if (!testCredentials) {
    const { privateKey } = generateKeyPairSync("rsa", {
      modulusLength: 2048,
      privateKeyEncoding: { type: "pkcs8", format: "pem" },
      publicKeyEncoding: { type: "spki", format: "pem" },
    });
    testCredentials = JSON.stringify({
      type: "service_account",
      client_email: "property-catalog@example.iam.gserviceaccount.com",
      private_key: privateKey,
    });
  }
  return {
    OWNER_REPORTS_SHEET_ID: sheetId,
    OWNER_REPORTS_GOOGLE_CREDENTIALS: testCredentials,
  };
}

function sheetBatch(workbook, requestedRanges) {
  return {
    spreadsheetId: sheetId,
    valueRanges: requestedRanges.map((range) => ({
      range: `${range}1000`,
      majorDimension: "ROWS",
      values: workbook[range.split("!")[0]],
    })),
  };
}

function googleFetch(input, options, { catalog, reports = reportingWorkbook() }) {
  assert.equal(options.cache, "no-store");
  assert.equal(options.redirect, "error");
  if (String(input) === oauthUrl) {
    assert.equal(options.method, "POST");
    const [, claims] = new URLSearchParams(options.body).get("assertion").split(".");
    assert.equal(
      JSON.parse(Buffer.from(claims, "base64url")).scope,
      "https://www.googleapis.com/auth/spreadsheets.readonly",
    );
    return Response.json({ access_token: "mock-google-access-token" });
  }

  const url = new URL(input);
  assert.equal(url.origin + url.pathname, sheetUrl);
  assert.equal(url.searchParams.get("majorDimension"), "ROWS");
  assert.equal(url.searchParams.get("valueRenderOption"), "UNFORMATTED_VALUE");
  assert.equal(new Headers(options.headers).get("authorization"), "Bearer mock-google-access-token");
  const requestedRanges = url.searchParams.getAll("ranges").map((range) => range.replaceAll("'", ""));
  if (requestedRanges[0] === ranges.catalog[0]) {
    assert.deepEqual(requestedRanges, ranges.catalog);
    return catalog ? Response.json(sheetBatch(catalog, ranges.catalog)) : new Response("Mock Google error", { status: 503 });
  }
  assert.deepEqual(requestedRanges, ranges.reports);
  return reports ? Response.json(sheetBatch(reports, ranges.reports)) : new Response("Mock Google error", { status: 503 });
}

function sanityFetch(url, options, { documents, queriesFile }) {
  const { appendFileSync } = require("node:fs");
  assert.equal(url.origin + url.pathname, sanityQueryUrl);
  assert.equal(options?.method ?? "GET", "GET");
  assert.equal(new Headers(options?.headers).get("authorization"), null);
  assert.equal(url.searchParams.get("perspective"), "published");
  const identifiers = JSON.parse(url.searchParams.get("$propertyIdentifiers"));
  assert.deepEqual(identifiers, [existingOffer, "01U/1126"]);
  const query = url.searchParams.get("query");
  assert.match(query, /propertyIdentifier in \$propertyIdentifiers/);
  assert.match(query, /\[0\.\.\.2\]/);
  const galleries = ["publicPhotos", "ownerPhotos"].filter((field) => query.includes(field));
  assert.equal(galleries.length, 1, "Reading one gallery must not query the other gallery.");
  const [gallery] = galleries;
  appendFileSync(queriesFile, `${gallery}\n`);
  const matches = documents.filter(({ propertyIdentifier }) => identifiers.includes(propertyIdentifier)).slice(0, 2);
  if (matches.some((document) => document[gallery] === "http-error")) {
    return new Response("Mock Sanity error", { status: 503 });
  }
  if (matches.some((document) => document[gallery] === "network-error")) {
    throw new TypeError("Mock Sanity network error");
  }
  return Response.json({ result: matches.map((document) => ({ photos: document[gallery] ?? null })) });
}

// The route test starts Next with this module preloaded and substitutes only upstream requests.
if (process.env.PROPERTY_CATALOG_TEST_SERVER === "1") {
  const { appendFileSync, readFileSync } = require("node:fs");
  const { rentalFetch, rentalRedis } = require("./rental-fixtures.cjs");
  const fetch = globalThis.fetch;
  globalThis.fetch = async (input, options) => {
    const url = new URL(input instanceof Request ? input.url : input);
    const upstreamRequestsFile = process.env.PROPERTY_CATALOG_TEST_BLOCK_UPSTREAM;
    if (upstreamRequestsFile && url.hostname !== "127.0.0.1") {
      appendFileSync(upstreamRequestsFile, `${url.origin}\n`);
      throw new Error("This test blocks upstream requests");
    }
    if (url.origin === redisUrl) {
      if (readFileSync(process.env.PROPERTY_CATALOG_TEST_REDIS_STATE, "utf8") === "offline") {
        return new Response("Mock Redis error", { status: 503 });
      }
      const command = JSON.parse(options.body);
      const rentalResponse = rentalRedis(command);
      if (rentalResponse) return rentalResponse;
      assert.equal(command[0], "EVAL");
      const mode = command[3 + Number(command[2])];
      return Response.json({ result: mode === "failure" ? -1 : 1 });
    }
    const rentalResponse = rentalFetch(url, options);
    if (rentalResponse) return rentalResponse;
    if (String(url) === oauthUrl || url.origin === new URL(sheetUrl).origin) {
      const workbooks = JSON.parse(readFileSync(process.env.PROPERTY_CATALOG_TEST_WORKBOOK, "utf8"));
      return googleFetch(url, options, workbooks);
    }
    if (url.hostname.endsWith(".sanity.io")) {
      return sanityFetch(url, options, {
        documents: JSON.parse(readFileSync(process.env.PROPERTY_CATALOG_TEST_SANITY_STATE, "utf8")),
        queriesFile: process.env.PROPERTY_CATALOG_TEST_SANITY_QUERIES,
      });
    }
    return fetch(input, options);
  };
}

module.exports = {
  catalogWorkbook,
  driveLinks,
  existingOffer,
  existingVideo,
  googleFetch,
  newOffer,
  oauthUrl,
  ranges,
  redisUrl,
  reportingWorkbook,
  sheetBatch,
  sheetsEnvironment,
};
