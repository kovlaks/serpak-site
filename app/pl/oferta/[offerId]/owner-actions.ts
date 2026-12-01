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
  if (!isOwnerPin(pin)) return "Wpisz kod PIN składający się z 6 cyfr.";

  const result = checkOwnerPin(offerId, pin, config, headers().get("x-vercel-forwarded-for"));
  if (result === "limited") return "Zbyt wiele prób. Spróbuj ponownie później.";
  if (result === "incorrect") return "Nieprawidłowy kod PIN. Spróbuj ponownie.";

  const { value, maxAge } = createOwnerSession(offerId, config);
  cookies().set(ownerSessionCookie, value, { ...ownerCookieOptions(offerId), maxAge });
  return null;
}

export async function signOutOwner(offerId: string) {
  if (!findPublicProperty(offerId)) return;
  cookies().set(ownerSessionCookie, "", { ...ownerCookieOptions(offerId), maxAge: 0 });
}
