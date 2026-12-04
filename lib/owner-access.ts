import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { limitOwnerPinAttempt } from "./owner-pin-protection";

const sessionLifetime = 8 * 60 * 60;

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
  return getDriveFolderId(url) ? url : undefined;
}

export function getDriveFolderId(url: unknown) {
  if (typeof url !== "string" || /[^\x21-\x7e]|["<>\\^`{|}]|%(?![0-9a-f]{2})/i.test(url)) return undefined;
  // Match folder links directly so malformed inputs cannot normalize into a valid path.
  const folderUrl = /^https:\/\/drive\.google\.com\/drive\/(?:u\/[0-9]+\/)?folders\/([A-Za-z0-9_-]+)\/?(?:[?#].*)?$/;
  return folderUrl.exec(url)?.[1];
}

type OwnerAccessConfig = NonNullable<ReturnType<typeof getOwnerAccessConfig>>;
type OwnerSessionScope = "demo" | "sheet";

function signSession(offerId: string, expiresAt: number, config: OwnerAccessConfig, scope: OwnerSessionScope) {
  const purpose = scope === "sheet" ? "owner-session-sheet-v1" : "owner-session-v1";
  return createHmac("sha256", config.signingKey)
    .update(JSON.stringify([purpose, offerId, expiresAt, config.pin]))
    .digest();
}

export function createOwnerSession(offerId: string, config: OwnerAccessConfig, scope: OwnerSessionScope = "demo") {
  const expiresAt = Math.floor(Date.now() / 1000) + sessionLifetime;
  const signature = signSession(offerId, expiresAt, config, scope).toString("base64url");
  const prefix = scope === "sheet" ? "sheet." : "";
  return { value: `${prefix}${expiresAt}.${signature}`, maxAge: sessionLifetime };
}

export function getOwnerSessionScope(offerId: string, token: string | undefined): OwnerSessionScope | undefined {
  const match = token?.match(/^(sheet\.)?([0-9]{1,12})\.([A-Za-z0-9_-]{43})$/);
  if (!match) return undefined;

  const config = getOwnerAccessConfig(offerId);
  const expiresAt = Number(match[2]);
  if (!config || expiresAt <= Math.floor(Date.now() / 1000)) return undefined;

  const scope = match[1] ? "sheet" : "demo";
  if (timingSafeEqual(signSession(offerId, expiresAt, config, scope), Buffer.from(match[3], "base64url"))) {
    return scope;
  }
  return undefined;
}

export function checkOwnerPin(
  offerId: string,
  pin: unknown,
  config: OwnerAccessConfig,
  vercelAddress: string | null,
) {
  const matches = isOwnerPin(pin) && timingSafeEqual(Buffer.from(pin), Buffer.from(config.pin));
  return limitOwnerPinAttempt(offerId, vercelAddress, config.signingKey, matches);
}
