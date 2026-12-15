const assert = require("node:assert/strict");
const { execFile, spawn, spawnSync } = require("node:child_process");
const { createHmac, randomBytes } = require("node:crypto");
const { mkdtempSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");
const { test } = require("node:test");
const { setTimeout: delay } = require("node:timers/promises");
const { promisify } = require("node:util");

const output = process.env.OWNER_REPORT_TEST_OUTPUT_DIR;
const accessModule = join(output, "lib/owner-access.js");
const protectionModule = join(output, "lib/owner-pin-protection.js");
const { checkOwnerPin, getOwnerAccessConfig, getOwnerDriveFolderUrl, getOwnerSessionScope, ownerCookieOptions } = require(accessModule);
const { isOwnerPinProtectionActive, limitTenantPinAdminAttempt } = require(protectionModule);
const execute = promisify(execFile);

const routeOffer = "01U-1126";
const otherOffer = "02U-1126";
const validPin = "012345";
const wrongPin = "654321";
const address = "198.51.100.10";
const redisUrl = "https://fictional.upstash.io";
const redisToken = "test-redis-token";

function configure(t, overwrites = {}) {
  const env = {
    OWNER_SESSION_SECRET: "ab".repeat(32),
    OWNER_PIN_01U_1126: validPin,
    OWNER_PIN_02U_1126: "543210",
    OWNER_REPORTS_MODE: "sheet",
    UPSTASH_REDIS_REST_URL: redisUrl,
    UPSTASH_REDIS_REST_TOKEN: redisToken,
    VERCEL: "1",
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

function redisRequest(url, options) {
  assert.equal(new URL(url).href, `${redisUrl}/`);
  assert.equal(options.method, "POST");
  assert.equal(options.cache, "no-store");
  assert.equal(options.redirect, "error");
  assert.ok(options.signal instanceof AbortSignal);
  const headers = new Headers(options.headers);
  assert.equal(headers.get("authorization"), `Bearer ${redisToken}`);
  assert.match(headers.get("content-type"), /^application\/json\b/);

  return JSON.parse(options.body);
}

function assertPinCommand(command) {
  const [name, script, keyCount, propertyKey, addressKey, mode, interval, addressLimit, propertyLimit] = command;
  assert.equal(name, "EVAL");
  assert.ok(script.length > 0);
  assert.equal(Number(keyCount), 2);
  assert.equal(typeof propertyKey, "string");
  assert.equal(typeof addressKey, "string");
  assert.notEqual(propertyKey, addressKey);
  assert.ok(["match", "failure"].includes(mode));
  assert.equal(Number(interval), 15 * 60 * 1000);
  assert.equal(Number(addressLimit), 5);
  assert.equal(Number(propertyLimit), 30);
  assert.ok(!command.includes(validPin));
  assert.ok(!command.includes(wrongPin));
}

test("valid, incorrect and malformed PIN submissions all pass through Redis", async (t) => {
  configure(t);
  const config = getOwnerAccessConfig(routeOffer);
  const modes = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    const command = redisRequest(url, options);
    assertPinCommand(command);
    const [, , , , , mode] = command;
    modes.push(mode);
    return Response.json({ result: mode === "match" ? 1 : -1 });
  });

  assert.equal(await checkOwnerPin(routeOffer, validPin, config, address), "valid");
  assert.equal(await checkOwnerPin(routeOffer, wrongPin, config, address), "incorrect");
  assert.equal(await checkOwnerPin(routeOffer, null, config, address), "incorrect");
  assert.equal(await checkOwnerPin(routeOffer, "12345", config, address), "incorrect");
  assert.deepEqual(modes, ["match", "failure", "failure", "failure"]);
});

test("existing owner sessions, cookie paths and underscore-suffixed Drive settings still work", (t) => {
  const driveFolder = "https://drive.google.com/drive/folders/fictional-owner-folder";
  configure(t, { OWNER_DRIVE_FOLDER_01U_1126: driveFolder, OWNER_DRIVE_FOLDER_02U_1126: undefined });
  const expiresAt = Math.floor(Date.now() / 1000) + 3600;
  const signingKey = Buffer.from(process.env.OWNER_SESSION_SECRET, "hex");

  for (const [scope, purpose, prefix] of [
    ["demo", "owner-session-v1", ""],
    ["sheet", "owner-session-sheet-v1", "sheet."],
  ]) {
    const signature = createHmac("sha256", signingKey)
      .update(JSON.stringify([purpose, "01U-1126", expiresAt, validPin]))
      .digest("base64url");
    const existingCookie = `${prefix}${expiresAt}.${signature}`;

    assert.equal(getOwnerSessionScope(routeOffer, existingCookie), scope);
    assert.equal(getOwnerSessionScope(otherOffer, existingCookie), undefined);
    assert.equal(getOwnerSessionScope("01U/1126", existingCookie), undefined);
  }

  assert.deepEqual(ownerCookieOptions(routeOffer), {
    httpOnly: true, secure: true, sameSite: "lax", path: "/pl/oferta/01U-1126",
  });
  assert.equal(getOwnerDriveFolderUrl(routeOffer), driveFolder);
  assert.equal(getOwnerDriveFolderUrl(otherOffer), undefined);
});

test("PIN authentication fails closed without usable Redis configuration", async (t) => {
  configure(t, { UPSTASH_REDIS_REST_TOKEN: undefined });
  const config = getOwnerAccessConfig(routeOffer);
  const fetch = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("Unconfigured Redis must not be contacted");
  });

  assert.equal(await checkOwnerPin(routeOffer, validPin, config, address), "unavailable");
  process.env.UPSTASH_REDIS_REST_TOKEN = redisToken;
  process.env.UPSTASH_REDIS_REST_URL = "http://fictional.upstash.io";
  assert.equal(await checkOwnerPin(routeOffer, validPin, config, address), "unavailable");
  delete process.env.UPSTASH_REDIS_REST_URL;
  assert.equal(await checkOwnerPin(routeOffer, validPin, config, address), "unavailable");
  assert.equal(fetch.mock.callCount(), 0);
});

test("PIN authentication fails closed on Redis connection, HTTP, command and response failures", async (t) => {
  configure(t);
  const config = getOwnerAccessConfig(routeOffer);
  const fetch = t.mock.method(globalThis, "fetch", async () => {
    throw new DOMException("Test timeout", "TimeoutError");
  });

  assert.equal(await checkOwnerPin(routeOffer, validPin, config, address), "unavailable");
  for (const response of [
    new Response("Redis error", { status: 503 }),
    Response.json({ error: "ERR Redis command failed" }),
    new Response("invalid JSON"),
    Response.json({ result: "1" }),
  ]) {
    fetch.mock.mockImplementation(async () => response);
    assert.equal(await checkOwnerPin(routeOffer, validPin, config, address), "unavailable");
  }
  assert.equal(fetch.mock.callCount(), 5);
});

test("hashes and normalizes trusted Vercel addresses and uses a shared fallback bucket", async (t) => {
  configure(t);
  const config = getOwnerAccessConfig(routeOffer);
  const keys = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    const command = redisRequest(url, options);
    assertPinCommand(command);
    const [, , , propertyKey, addressKey] = command;
    keys.push({ propertyKey, addressKey });
    return Response.json({ result: -1 });
  });

  const ipv6 = "2001:0DB8:0:00:000:0:0000:1";
  const forwardedList = `${address}, 203.0.113.12`;
  for (const input of [
    address, `::ffff:${address}`, ipv6, "2001:db8::1", forwardedList, null,
  ]) {
    assert.equal(await checkOwnerPin(routeOffer, wrongPin, config, input), "incorrect");
  }
  const otherConfig = getOwnerAccessConfig(otherOffer);
  assert.equal(await checkOwnerPin(otherOffer, wrongPin, otherConfig, address), "incorrect");
  process.env.OWNER_SESSION_SECRET = "cd".repeat(32);
  assert.equal(await checkOwnerPin(routeOffer, wrongPin, getOwnerAccessConfig(routeOffer), address), "incorrect");
  delete process.env.VERCEL;
  assert.equal(await checkOwnerPin(routeOffer, wrongPin, config, address), "incorrect");

  const [
    ipv4Key, mappedKey, ipv6Key, compressedKey, listKey, missingKey, otherPropertyKey, rotatedKey, offVercelKey,
  ] = keys.map(({ addressKey }) => addressKey);
  const previousPropertyKey = "owner-pin:v1:{01U-1126}:failures";
  const previousAddressHash = createHmac("sha256", config.signingKey)
    .update(JSON.stringify(["owner-pin-address-v1", "01U-1126", address]))
    .digest("hex");
  assert.equal(keys[0].propertyKey, previousPropertyKey);
  assert.equal(ipv4Key, `${previousPropertyKey}:address:${previousAddressHash}`);
  assert.equal(ipv4Key, mappedKey);
  assert.equal(ipv6Key, compressedKey);
  assert.equal(listKey, missingKey);
  assert.equal(offVercelKey, missingKey);
  assert.notEqual(ipv4Key, ipv6Key);
  assert.notEqual(ipv4Key, otherPropertyKey);
  assert.notEqual(ipv4Key, rotatedKey);
  assert.notEqual(ipv4Key, missingKey);
  for (const { addressKey: key } of keys) {
    assert.ok(!key.includes(address));
    assert.ok(!key.includes("2001:db8::1"));
    assert.ok(!key.includes(ipv6));
  }
});

const redisInstalled = ["redis-server", "redis-cli"].every((binary) =>
  spawnSync(binary, ["--version"], { stdio: "ignore" }).status === 0);

async function localRedis(t) {
  const directory = mkdtempSync(join(tmpdir(), "serpak-test-redis-"));
  const socket = join(directory, "redis.sock");
  const server = spawn("redis-server", [
    "--port", "0", "--unixsocket", socket, "--unixsocketperm", "700",
    "--save", "", "--appendonly", "no", "--dir", directory,
  ], { stdio: "ignore" });
  const closed = new Promise((resolve) => server.once("close", resolve));
  let startupError;
  server.once("error", (error) => { startupError = error; });
  t.after(async () => {
    server.kill();
    await closed;
    rmSync(directory, { recursive: true, force: true });
  });

  async function redis(...command) {
    const { stdout } = await execute("redis-cli", ["-s", socket, "--json", ...command.map(String)], {
      timeout: 5000,
    });
    return JSON.parse(stdout);
  }

  for (let attempt = 0; attempt < 30; attempt += 1) {
    if (startupError) throw startupError;
    if (server.exitCode !== null) throw new Error("Local Redis exited during startup");
    try {
      if (await redis("PING") === "PONG") return redis;
    } catch (error) {
      if (attempt === 29) throw error;
    }
    await delay(50);
  }
  throw new Error("Local Redis did not start");
}

function loadAnotherInstance() {
  delete require.cache[accessModule];
  delete require.cache[protectionModule];
  return require(accessModule).checkOwnerPin;
}

test("enforces rolling client and property limits across concurrent instances", {
  skip: redisInstalled ? false : "Install redis-server and redis-cli to exercise the production Lua script.",
}, async (t) => {
  configure(t);
  const redis = await localRedis(t);
  const config = getOwnerAccessConfig(routeOffer);
  const otherConfig = getOwnerAccessConfig(otherOffer);
  const anotherInstance = loadAnotherInstance();
  assert.notEqual(checkOwnerPin, anotherInstance);
  const instances = [checkOwnerPin, anotherInstance];
  const commands = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    const command = redisRequest(url, options);
    if (Number(command[2]) === 1) {
      assert.equal(command[4], "probe");
    } else {
      assertPinCommand(command);
      commands.push(command);
    }
    return Response.json({ result: await redis(...command) });
  });

  const clientAttempts = await Promise.all(Array.from({ length: 20 }, (_, index) =>
    instances[index % 2](routeOffer, wrongPin, config, address)));
  assert.equal(clientAttempts.filter((result) => result === "incorrect").length, 5);
  assert.equal(clientAttempts.filter((result) => result === "limited").length, 15);
  assert.equal(await anotherInstance(routeOffer, validPin, config, address), "limited");
  assert.equal(await anotherInstance(routeOffer, validPin, config, "203.0.113.1"), "valid");
  assert.equal(await anotherInstance(otherOffer, wrongPin, otherConfig, address), "incorrect");

  const propertyKey = commands[0][3];
  const addressKey = commands[0][4];
  const window = 15 * 60 * 1000;
  for (const key of [propertyKey, addressKey]) {
    assert.equal(await redis("ZCARD", key), 5);
    const expiry = await redis("PTTL", key);
    assert.ok(expiry > 0 && expiry <= window);
  }

  // Move one failure just outside the rolling window without waiting 15 minutes.
  const [expiredAttempt] = await redis("ZRANGE", addressKey, 0, 0);
  const [seconds, microseconds] = await redis("TIME");
  const cutoff = Number(seconds) * 1000 + Math.floor(Number(microseconds) / 1000) - window;
  await redis("ZADD", propertyKey, cutoff, expiredAttempt);
  await redis("ZADD", addressKey, cutoff, expiredAttempt);
  assert.equal(await anotherInstance(routeOffer, wrongPin, config, address), "incorrect");
  assert.equal(await checkOwnerPin(routeOffer, wrongPin, config, address), "limited");

  const propertyAttempts = await Promise.all(Array.from({ length: 40 }, (_, index) =>
    instances[index % 2](routeOffer, wrongPin, config, `203.0.113.${index + 2}`)));
  assert.equal(propertyAttempts.filter((result) => result === "incorrect").length, 25);
  assert.equal(propertyAttempts.filter((result) => result === "limited").length, 15);
  assert.equal(await redis("ZCARD", propertyKey), 30);
  assert.equal(await anotherInstance(routeOffer, validPin, config, "203.0.113.100"), "limited");
  assert.ok(await isOwnerPinProtectionActive(routeOffer));
  assert.equal(await redis("ZCARD", propertyKey), 30);
  assert.equal(await checkOwnerPin(otherOffer, "543210", otherConfig, address), "valid");
});

test("tenant PIN generation charges every attempt and keeps Redis limits separate from sign-in", {
  skip: redisInstalled ? false : "Install redis-server and redis-cli to exercise the production Lua script.",
}, async (t) => {
  configure(t);
  const redis = await localRedis(t);
  const key = randomBytes(32);
  const commands = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    const command = redisRequest(url, options);
    commands.push(command);
    return Response.json({ result: await redis(...command) });
  });

  const attempts = await Promise.all(Array.from({ length: 8 }, () => limitTenantPinAdminAttempt(address, key)));
  assert.equal(attempts.filter((result) => result === "allowed").length, 5);
  assert.equal(attempts.filter((result) => result === "limited").length, 3);
  assert.equal(await limitTenantPinAdminAttempt(`::ffff:${address}`, key), "limited");
  assert.equal(await limitTenantPinAdminAttempt("203.0.113.1", key), "allowed");
  for (const command of commands) {
    assertPinCommand(command);
    assert.equal(command[3], "tenant-pin-admin:v1:{global}:attempts");
    assert.ok(!command.join(" ").includes(address) && !command.join(" ").includes(key.toString("hex")));
  }
  assert.equal(await checkOwnerPin(routeOffer, validPin, getOwnerAccessConfig(routeOffer), address), "valid");
});
