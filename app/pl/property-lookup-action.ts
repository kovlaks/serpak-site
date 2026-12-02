"use server";

import { redirect } from "next/navigation";
import { getActiveProperty } from "../../lib/property-catalog";
import { canonicalOfferIdFromRoute } from "../../lib/property-catalog-schema";

export async function lookupProperty(offerNumber: string) {
  if (typeof offerNumber !== "string") return "invalid";

  const offerId = offerNumber.trim().toUpperCase().replace(/\//g, "-");
  if (!canonicalOfferIdFromRoute(offerId)) return "invalid";
  if (!(await getActiveProperty(offerId))) return "missing";

  redirect(`/pl/oferta/${offerId}`);
}
