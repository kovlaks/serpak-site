import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import {
  getOwnerAccessConfig,
  getOwnerSessionScope,
  isOwnerPin,
  ownerSessionCookie,
} from "./owner-access";
import { isOwnerPinProtectionActive, limitOwnerPinAttempt } from "./owner-pin-protection";
import { canonicalOfferIdFromRoute } from "./property-catalog-schema";
import { getActiveTenancy, type RentalTenancy } from "./rental-data";
import type { RentalRole } from "./rental-services";

const sessionLifetime = 8 * 60 * 60;
export const tenantSessionCookie = "tenant_session";

export function createTenantPinHash(
  propertyId: string,
  tenancyId: string,
  pin: string,
  signingKey: Buffer,
) {
  return createHmac("sha256", signingKey)
    .update(JSON.stringify(["rental-tenant-pin-v1", propertyId, tenancyId, pin]))
    .digest("hex");
}

export function tenantPinHashMatches(tenancy: RentalTenancy, pin: unknown, signingKey: Buffer) {
  if (!isOwnerPin(pin) || !tenancy.tenantPinHash || !/^[a-f0-9]{64}$/.test(tenancy.tenantPinHash)) {
    return false;
  }
  const expected = createTenantPinHash(tenancy.propertyId, tenancy.id, pin, signingKey);
  return timingSafeEqual(Buffer.from(expected, "hex"), Buffer.from(tenancy.tenantPinHash, "hex"));
}

export async function getRentalSignInConfig(offerId: string, role: RentalRole) {
  if (!canonicalOfferIdFromRoute(offerId) || (role !== "owner" && role !== "tenant")) return undefined;
  const ownerConfig = getOwnerAccessConfig(offerId);
  if (!ownerConfig) return undefined;

  try {
    const tenancy = await getActiveTenancy(offerId);
    if (!tenancy) return undefined;
    if (role === "tenant" && (
      !tenancy.tenantPinHash ||
      !/^[a-f0-9]{64}$/.test(tenancy.tenantPinHash) ||
      tenantPinHashMatches(tenancy, ownerConfig.pin, ownerConfig.signingKey)
    )) return undefined;
    return { tenancy, signingKey: ownerConfig.signingKey };
  } catch {
    return undefined;
  }
}

export function checkTenantPin(
  tenancy: RentalTenancy,
  pin: unknown,
  signingKey: Buffer,
  vercelAddress: string | null,
) {
  return limitOwnerPinAttempt(
    tenancy.propertyId, vercelAddress, signingKey, tenantPinHashMatches(tenancy, pin, signingKey), "tenant",
  );
}

function signTenantSession(tenancy: RentalTenancy, expiresAt: number, signingKey: Buffer) {
  return createHmac("sha256", signingKey)
    .update(JSON.stringify([
      "rental-tenant-session-v1", tenancy.propertyId, tenancy.id, tenancy.tenantPinHash, expiresAt,
    ]))
    .digest();
}

export function createTenantSession(tenancy: RentalTenancy, signingKey: Buffer) {
  const expiresAt = Math.floor(Date.now() / 1000) + sessionLifetime;
  const signature = signTenantSession(tenancy, expiresAt, signingKey).toString("base64url");
  return { value: `${expiresAt}.${signature}`, maxAge: sessionLifetime };
}

export function isTenantSessionValid(tenancy: RentalTenancy, token: string | undefined, signingKey: Buffer) {
  const match = token?.match(/^([0-9]{1,12})\.([A-Za-z0-9_-]{43})$/);
  if (!match || !tenancy.tenantPinHash || !/^[a-f0-9]{64}$/.test(tenancy.tenantPinHash)) return false;
  const expiresAt = Number(match[1]);
  if (expiresAt <= Math.floor(Date.now() / 1000)) return false;
  const signature = Buffer.from(match[2], "base64url");
  return timingSafeEqual(signTenantSession(tenancy, expiresAt, signingKey), signature);
}

export type RentalAccess =
  | { kind: "unavailable" | "signedOut" }
  | { kind: "ready"; tenancy: RentalTenancy };

export async function getRentalAccess(offerId: string, role: RentalRole): Promise<RentalAccess> {
  const config = await getRentalSignInConfig(offerId, role);
  if (!config) return { kind: "unavailable" };

  const jar = await cookies();
  if (role === "tenant") {
    const token = jar.get(tenantSessionCookie)?.value;
    if (!isTenantSessionValid(config.tenancy, token, config.signingKey)) return { kind: "signedOut" };
  } else {
    const scope = getOwnerSessionScope(offerId, jar.get(ownerSessionCookie)?.value);
    const currentScope = process.env.OWNER_REPORTS_MODE ?? "demo";
    if (!scope || scope !== currentScope) return { kind: "signedOut" };
  }

  if (!await isOwnerPinProtectionActive(offerId, role)) return { kind: "unavailable" };
  return { kind: "ready", tenancy: config.tenancy };
}
