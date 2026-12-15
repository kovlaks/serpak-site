import "server-only";

import { createHmac, randomUUID } from "node:crypto";
import { isIP } from "node:net";

const windowMs = 15 * 60 * 1000;
const addressLimit = 5;
const propertyLimit = 30;

// Redis serializes the whole decision. Use its clock and keep only failures in the rolling window.
const evaluateAttempt = `
local time = redis.call('TIME')
local now = tonumber(time[1]) * 1000 + math.floor(tonumber(time[2]) / 1000)
local window = tonumber(ARGV[2])
local cutoff = now - window

redis.call('ZREMRANGEBYSCORE', KEYS[1], '-inf', cutoff)
if ARGV[1] == 'probe' then return 1 end

redis.call('ZREMRANGEBYSCORE', KEYS[2], '-inf', cutoff)
if redis.call('ZCARD', KEYS[1]) >= tonumber(ARGV[4])
  or redis.call('ZCARD', KEYS[2]) >= tonumber(ARGV[3]) then
  return 0
end
if ARGV[1] == 'match' then return 1 end

for _, key in ipairs(KEYS) do
  redis.call('ZADD', key, now, ARGV[5])
  redis.call('PEXPIRE', key, window)
end
return -1
`;

function getRedisConfig() {
  const rawUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!rawUrl || !token || !/^[\x21-\x7e]+$/.test(token)) return undefined;

  try {
    const url = new URL(rawUrl);
    if (url.protocol !== "https:" || !url.hostname.endsWith(".upstash.io") || url.port ||
      url.username || url.password || url.pathname !== "/" || url.search || url.hash) return undefined;
    return { url: url.origin, token };
  } catch {
    return undefined;
  }
}

function trustedClientAddress(vercelAddress: string | null) {
  // Only Vercel's ingress supplies this header. Every unresolved address shares a bucket.
  if (process.env.VERCEL !== "1" || !vercelAddress || vercelAddress.includes("%")) return null;

  const family = isIP(vercelAddress);
  if (family === 4) return vercelAddress;
  if (family !== 6) return null;

  const normalized = new URL(`http://[${vercelAddress}]`).hostname.slice(1, -1);
  const mapped = normalized.match(/^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
  if (!mapped) return normalized;

  const hex = mapped[1].padStart(4, "0") + mapped[2].padStart(4, "0");
  return Buffer.from(hex, "hex").join(".");
}

function propertyKey(offerId: string, role: "owner" | "tenant" = "owner") {
  // Keep the property and its address keys in the same Redis hash slot.
  return `${role}-pin:v1:{${offerId}}:failures`;
}

export async function redisProtectionCommand(command: string[]) {
  const config = getRedisConfig();
  if (!config) return undefined;

  try {
    const response = await fetch(config.url, {
      method: "POST",
      headers: { Authorization: `Bearer ${config.token}`, "Content-Type": "application/json" },
      body: JSON.stringify(command),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(3_000),
    });
    if (!response.ok) return undefined;

    const { error, result } = await response.json() as { error?: unknown; result?: unknown };
    return error === undefined ? result : undefined;
  } catch {
    return undefined;
  }
}

function evaluate(keys: string[], mode: "probe" | "match" | "failure") {
  return redisProtectionCommand([
    "EVAL", evaluateAttempt, String(keys.length), ...keys,
    mode, String(windowMs), String(addressLimit), String(propertyLimit), randomUUID(),
  ]);
}

export function isPinProtectionConfigured() {
  return Boolean(getRedisConfig());
}

export async function limitTenantPinAdminAttempt(vercelAddress: string | null, adminKey: Buffer) {
  // Charge every submission, including successful ones, across all properties and tenancies.
  const key = "tenant-pin-admin:v1:{global}:attempts";
  const addressHash = createHmac("sha256", adminKey)
    .update(trustedClientAddress(vercelAddress) ?? "unknown")
    .digest("hex");
  // The shared script's failure path atomically records one attempt and returns -1.
  const result = await evaluate([key, `${key}:address:${addressHash}`], "failure");
  if (result === -1) return "allowed";
  return result === 0 ? "limited" : "unavailable";
}

export async function limitOwnerPinAttempt(
  offerId: string,
  vercelAddress: string | null,
  signingKey: Buffer,
  matches: boolean,
  role: "owner" | "tenant" = "owner",
) {
  const addressHash = createHmac("sha256", signingKey)
    .update(JSON.stringify([`${role}-pin-address-v1`, offerId, trustedClientAddress(vercelAddress)]))
    .digest("hex");
  const key = propertyKey(offerId, role);
  const result = await evaluate([key, `${key}:address:${addressHash}`], matches ? "match" : "failure");

  if (result === 0) return "limited";
  if (result === 1 && matches) return "valid";
  if (result === -1 && !matches) return "incorrect";
  return "unavailable";
}

export async function isOwnerPinProtectionActive(offerId: string, role: "owner" | "tenant" = "owner") {
  // EVAL runs a write-class command even for reads, so a read-only token cannot pass this probe.
  return await evaluate([propertyKey(offerId, role)], "probe") === 1;
}
