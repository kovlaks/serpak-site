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
import { findPublicProperty } from "../../../../lib/properties";

export async function signInOwner(offerId: string, _previousError: string | null, formData: FormData) {
  const config = findPublicProperty(offerId) && getOwnerAccessConfig(offerId);
  if (!config) return "Raport właściciela jest obecnie niedostępny.";

  const pin = formData.get("pin");
  const result = await checkOwnerPin(offerId, pin, config, headers().get("x-vercel-forwarded-for"));
  if (result === "unavailable") return "Raport właściciela jest obecnie niedostępny.";
  if (result === "limited") return "Zbyt wiele prób. Spróbuj ponownie później.";
  if (result === "incorrect") {
    return isOwnerPin(pin)
      ? "Nieprawidłowy kod PIN. Spróbuj ponownie."
      : "Wpisz kod PIN składający się z 6 cyfr.";
  }

  const scope = process.env.OWNER_REPORTS_MODE === "sheet" ? "sheet" : "demo";
  const { value, maxAge } = createOwnerSession(offerId, config, scope);
  cookies().set(ownerSessionCookie, value, { ...ownerCookieOptions(offerId), maxAge });
  return null;
}

export async function signOutOwner(offerId: string) {
  if (!findPublicProperty(offerId)) return;
  cookies().set(ownerSessionCookie, "", { ...ownerCookieOptions(offerId), maxAge: 0 });
}
