const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { once } = require("node:events");
const {
  cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, utimesSync, writeFileSync,
} = require("node:fs");
const { createServer } = require("node:net");
const { tmpdir } = require("node:os");
const { join, resolve } = require("node:path");
const { setTimeout: delay } = require("node:timers/promises");
const { driveLinks, redisUrl, sheetsEnvironment } = require("./property-catalog-fixtures.cjs");
const { rentalEnvironment } = require("./rental-fixtures.cjs");

const root = resolve(__dirname, "..");
const mockPin = "032467";
const secondPin = "674230";

async function reservePort() {
  const listener = createServer().listen(0, "127.0.0.1");
  await once(listener, "listening");
  const { port } = listener.address();
  await new Promise((resolve) => listener.close(resolve));
  return port;
}

async function startNext(t, { catalog, reports, sanity = [], rental, notify = false, blockUpstream = false, adminKey = "" }) {
  const buildDirectory = join(root, ".next");
  assert.ok(existsSync(join(buildDirectory, "BUILD_ID")), "Run npm run build before the route tests.");
  const scratch = mkdtempSync(join(tmpdir(), "serpak-catalog-routes-"));
  const scratchBuild = join(scratch, ".next");
  cpSync(buildDirectory, scratchBuild, { recursive: true, filter: (path) => path !== join(buildDirectory, "cache") });
  cpSync(join(root, "next.config.js"), join(scratch, "next.config.js"));
  symlinkSync(join(root, "node_modules"), join(scratch, "node_modules"), "dir");
  const workbookFile = join(scratch, "workbook.json");
  const rentalFile = join(scratch, "rental.json");
  const notificationFile = join(scratch, "notifications.json");
  const agencyQueriesFile = join(scratch, "agency-queries");
  const upstreamRequestsFile = join(scratch, "upstream-requests");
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
  const setRental = (workbook) => writeFileSync(rentalFile, JSON.stringify(workbook));
  const readRental = () => JSON.parse(readFileSync(rentalFile, "utf8"));
  const setNotification = (mode) => writeFileSync(notificationFile, JSON.stringify({ mode, requests: [] }));
  const readNotifications = () => JSON.parse(readFileSync(notificationFile, "utf8")).requests;
  const agencyQueries = () => readFileSync(agencyQueriesFile, "utf8").split("\n").filter(Boolean);
  const upstreamRequests = () => readFileSync(upstreamRequestsFile, "utf8").split("\n").filter(Boolean);

  setWorkbooks(catalog, reports);
  setRental(rental ?? null);
  setNotification("online");
  setRedis("online");
  setSanity(sanity);
  writeFileSync(sanityQueriesFile, "");
  writeFileSync(agencyQueriesFile, "");
  writeFileSync(upstreamRequestsFile, "");

  const port = await reservePort();
  const origin = `http://127.0.0.1:${port}`;
  const env = {
    ...process.env,
    ...sheetsEnvironment(),
    ...rentalEnvironment(Boolean(rental), notify),
    PROPERTY_CATALOG_TEST_RENTAL: rentalFile,
    PROPERTY_CATALOG_TEST_NOTIFICATIONS: notificationFile,
    PROPERTY_CATALOG_TEST_AGENCY_QUERIES: agencyQueriesFile,
    PROPERTY_CATALOG_TEST_BLOCK_UPSTREAM: blockUpstream ? upstreamRequestsFile : "",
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
    RENTAL_PIN_ADMIN_KEY: adminKey,
    OWNER_PIN_01U_1126: mockPin,
    OWNER_PIN_02U_1226: secondPin,
    OWNER_PIN_07U_1226: "bad-pin",
    OWNER_DRIVE_FOLDER_01U_1126: driveLinks.existing,
    OWNER_DRIVE_FOLDER_02U_1226: driveLinks.new,
    UPSTASH_REDIS_REST_URL: redisUrl,
    UPSTASH_REDIS_REST_TOKEN: "mock-redis-token",
  };
  env.RENTAL_GOOGLE_CREDENTIALS = rental
    ? JSON.stringify({
      ...JSON.parse(env.OWNER_REPORTS_GOOGLE_CREDENTIALS),
      client_email: "rental-test@example.iam.gserviceaccount.com",
    })
    : "";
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
      return {
        origin, request, setWorkbooks, setRedis, setSanity, sanityQueries, expireDataCache,
        setRental, readRental, setNotification, readNotifications, agencyQueries, upstreamRequests, logs: () => logs,
      };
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

function inputValue(markup, attribute) {
  return decodeAttribute(markup.match(new RegExp(`\\b${attribute}="([^"]*)"`))?.[1] ?? "");
}

function formFields(html, field, value) {
  // Submit server-rendered forms as a browser would when JavaScript is disabled.
  const forms = html.match(/<form\b[^>]*>[^]*?<\/form>/g) ?? [];
  const form = forms.find((markup) => {
    const fieldMarkup = [...markup.matchAll(/<input\b[^>]*>/g)].find(([tag]) => inputValue(tag, "name") === field)?.[0];
    return fieldMarkup && (value === undefined || inputValue(fieldMarkup, "value") === value);
  });
  assert.ok(form, `The form with field ${field} ${value ?? ""} is present.`);
  const fields = new FormData();
  for (const [input] of form.matchAll(/<input\b[^>]*>/g)) {
    const name = inputValue(input, "name");
    if (name) fields.set(name, inputValue(input, "value"));
  }
  assert.ok([...fields.keys()].some((name) => name.startsWith("$ACTION_REF_")));
  return fields;
}

async function submit(server, path, fields, cookie) {
  return server.request(path, {
    method: "POST",
    headers: { origin: server.origin, ...(cookie ? { cookie } : {}) },
    body: fields,
  });
}

async function signIn(server, path, html, pin, role = "owner") {
  const sectionId = role === "tenant" ? "strefa-najemcy" : "strefa-wlasciciela";
  const section = html.slice(html.indexOf(`id="${sectionId}"`));
  assert.ok(html.includes(`id="${sectionId}"`), `The ${role} access section is present.`);
  const fields = formFields(section, "pin");
  fields.set("pin", pin);
  return submit(server, path, fields);
}

module.exports = {
  assertPrivate, decodeAttribute, formFields, mockPin, page, secondPin, signIn, startNext, submit,
};
