import { randomBytes, timingSafeEqual } from "node:crypto";
import { getOwnerAccessConfig, isOwnerPin } from "../../../../lib/owner-access";
import { isPinProtectionConfigured, limitTenantPinAdminAttempt } from "../../../../lib/owner-pin-protection";
import { canonicalOfferIdFromRoute } from "../../../../lib/property-catalog-schema";
import { createTenantPinHash } from "../../../../lib/rental-access";
import { isRentalRecordId } from "../../../../lib/rental-data";
import { adminForm } from "./form";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const headers = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "same-origin",
};

function hexKey(value: unknown) {
  return typeof value === "string" && /^[a-f0-9]{64}$/i.test(value) ? Buffer.from(value, "hex") : null;
}

function configuredKey() {
  const key = hexKey(process.env.RENTAL_PIN_ADMIN_KEY);
  const signingKey = hexKey(process.env.OWNER_SESSION_SECRET);
  if (!key || !signingKey || timingSafeEqual(key, signingKey) || !isPinProtectionConfigured()) return null;
  return key;
}

// Serve a standalone document so site scripts and navigation never see the form.
export function GET() {
  if (!configuredKey()) return new Response("Generator jest niedostępny.", { status: 503, headers });
  const nonce = randomBytes(16).toString("base64");
  return new Response(adminForm(nonce), {
    headers: {
      ...headers,
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": `default-src 'none'; script-src 'nonce-${nonce}'; style-src 'nonce-${nonce}'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
    },
  });
}

function reject(status: number) {
  return new Response(null, { status, headers });
}

export async function POST(request: Request) {
  const key = configuredKey();
  if (!key) return reject(503);

  const url = new URL(request.url);
  const protocol = process.env.VERCEL === "1" ? "https:" : url.protocol;
  if (request.headers.get("origin") !== `${protocol}//${request.headers.get("host")}`) return reject(403);
  if (url.search || request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return reject(400);
  }
  if (Number(request.headers.get("content-length")) > 1024) return reject(413);

  const limit = await limitTenantPinAdminAttempt(request.headers.get("x-vercel-forwarded-for"), key);
  if (limit === "limited") return reject(429);
  if (limit !== "allowed") return reject(503);

  const input = await request.json().catch(() => null);
  const supplied = hexKey(input?.adminKey);
  if (!supplied || !timingSafeEqual(supplied, key)) return reject(403);

  const propertyId = canonicalOfferIdFromRoute(input.propertyId);
  const { tenancyId, pin } = input;
  if (!propertyId || !isRentalRecordId(tenancyId) || !isOwnerPin(pin)) return reject(400);

  const config = getOwnerAccessConfig(propertyId);
  if (!config) return reject(503);
  if (timingSafeEqual(Buffer.from(pin), Buffer.from(config.pin))) return reject(400);

  return new Response(createTenantPinHash(propertyId, tenancyId, pin, config.signingKey), { headers });
}
