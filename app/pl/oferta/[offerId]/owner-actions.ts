"use server";

import { cookies, headers } from "next/headers";
import {
  checkOwnerPin,
  createOwnerSession,
  getOwnerAccessConfig,
  isOwnerPin,
  ownerCookieOptions,
  ownerSessionCookie,
} from "../../../../lib/owner-access";
import { getActiveProperty } from "../../../../lib/property-catalog";
import { canonicalOfferIdFromRoute } from "../../../../lib/property-catalog-schema";

export async function signInOwner(offerId: string, _previousError: string | null, formData: FormData) {
  const property = await getActiveProperty(offerId);
  const config = property && getOwnerAccessConfig(offerId);
  if (!config) return "Raport właściciela jest obecnie niedostępny.";

  const pin = formData.get("pin");
  const result = await checkOwnerPin(offerId, pin, config, (await headers()).get("x-vercel-forwarded-for"));
  if (result === "unavailable") return "Raport właściciela jest obecnie niedostępny.";
  if (result === "limited") return "Zbyt wiele prób. Spróbuj ponownie później.";
  if (result === "incorrect") {
    return isOwnerPin(pin)
      ? "Nieprawidłowy kod PIN. Spróbuj ponownie."
      : "Wpisz kod PIN składający się z 6 cyfr.";
  }

  const scope = process.env.OWNER_REPORTS_MODE === "sheet" ? "sheet" : "demo";
  const { value, maxAge } = createOwnerSession(offerId, config, scope);
  (await cookies()).set(ownerSessionCookie, value, { ...ownerCookieOptions(offerId), maxAge });
  return null;
}

export async function signOutOwner(offerId: string) {
  if (!canonicalOfferIdFromRoute(offerId)) return;
  (await cookies()).set(ownerSessionCookie, "", { ...ownerCookieOptions(offerId), maxAge: 0 });
}
