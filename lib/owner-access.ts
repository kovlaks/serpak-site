import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { isIP } from "node:net";

const sessionLifetime = 8 * 60 * 60;
const attemptWindow = 15 * 60 * 1000;
const addressLimit = 5;
const propertyLimit = 30;

export const ownerSessionCookie = "owner_session";

export function ownerCookieOptions(offerId: string) {
  return {
    httpOnly: true,
    secure: true,
    sameSite: "lax" as const,
    path: `/pl/oferta/${offerId}`,
  };
}

export function isOwnerPin(value: unknown): value is string {
  return typeof value === "string" && value.length === 6 && /^[0-9]{6}$/.test(value);
}

export function getOwnerAccessConfig(offerId: string) {
  const pin = process.env[`OWNER_PIN_${offerId.replace("-", "_")}`];
  const sessionSecret = process.env.OWNER_SESSION_SECRET;
  if (!isOwnerPin(pin) || sessionSecret?.length !== 64 || !/^[0-9a-f]{64}$/i.test(sessionSecret)) {
    return undefined;
  }
  return { pin, signingKey: Buffer.from(sessionSecret, "hex") };
}

export function getOwnerDriveFolderUrl(offerId: string) {
  const url = process.env[`OWNER_DRIVE_FOLDER_${offerId.replace("-", "_")}`]?.trim();
  if (!url || /[^\x21-\x7e]|["<>\\^`{|}]|%(?![0-9a-f]{2})/i.test(url)) return undefined;

  // Match folder links directly so malformed inputs cannot normalize into a valid path.
  const folderUrl = /^https:\/\/drive\.google\.com\/drive\/(?:u\/[0-9]+\/)?folders\/[A-Za-z0-9_-]+\/?(?:[?#].*)?$/;
  return folderUrl.test(url) ? url : undefined;
}

type OwnerAccessConfig = NonNullable<ReturnType<typeof getOwnerAccessConfig>>;

function matchesOwnerPin(pin: string, config: OwnerAccessConfig) {
  return timingSafeEqual(Buffer.from(pin), Buffer.from(config.pin));
}

function signSession(offerId: string, expiresAt: number, config: OwnerAccessConfig) {
  return createHmac("sha256", config.signingKey)
    .update(JSON.stringify(["owner-session-v1", offerId, expiresAt, config.pin]))
    .digest();
}

export function createOwnerSession(offerId: string, config: OwnerAccessConfig) {
  const expiresAt = Math.floor(Date.now() / 1000) + sessionLifetime;
  const signature = signSession(offerId, expiresAt, config).toString("base64url");
  return { value: `${expiresAt}.${signature}`, maxAge: sessionLifetime };
}

export function hasOwnerSession(offerId: string, token: string | undefined) {
  const config = getOwnerAccessConfig(offerId);
  const match = token?.match(/^([0-9]{1,12})\.([A-Za-z0-9_-]{43})$/);
  if (!config || !match) return false;

  const expiresAt = Number(match[1]);
  if (expiresAt <= Math.floor(Date.now() / 1000)) return false;

  return timingSafeEqual(signSession(offerId, expiresAt, config), Buffer.from(match[2], "base64url"));
}

type AttemptWindow = {
  expiresAt: number;
  total: number;
  byAddress: Map<string, number>;
};

// Best-effort limits within a warm process. Instances do not share counters.
const attemptWindows = new Map<string, AttemptWindow>();

export function checkOwnerPin(
  offerId: string,
  pin: string,
  config: OwnerAccessConfig,
  vercelAddress: string | null,
): "valid" | "incorrect" | "limited" {
  const address = process.env.VERCEL === "1" && vercelAddress && isIP(vercelAddress)
    ? vercelAddress
    : "unknown";
  const now = Date.now();
  let window = attemptWindows.get(offerId);
  if (!window || window.expiresAt <= now) {
    window = { expiresAt: now + attemptWindow, total: 0, byAddress: new Map() };
    attemptWindows.set(offerId, window);
  }

  const addressFailures = window.byAddress.get(address) ?? 0;
  if (window.total >= propertyLimit || addressFailures >= addressLimit) return "limited";
  if (matchesOwnerPin(pin, config)) return "valid";

  window.total += 1;
  window.byAddress.set(address, addressFailures + 1);
  return "incorrect";
}
