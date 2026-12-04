"use server";

import { redirect } from "next/navigation";
import { getActiveProperty } from "../../lib/property-catalog";
import { normalizePropertyIdentifier } from "../../lib/property-identifier";

export async function lookupProperty(offerNumber: string) {
  const offerId = normalizePropertyIdentifier(offerNumber);
  if (!offerId) return "invalid";
  if (!(await getActiveProperty(offerId))) return "missing";

  redirect(`/pl/oferta/${offerId}`);
}
