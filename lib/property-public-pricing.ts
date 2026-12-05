const publicPricingByOffer = new Map([
  ["01U-1126", {
    administrativeCharge: 520,
    tenantCommission: 0,
    ownerPackage: { name: "Najem Split", href: "/pl/najem-split" },
  }],
]);

export function getPropertyPublicPricing(offerNumber: string, rent?: string) {
  const pricing = publicPricingByOffer.get(offerNumber);
  if (!pricing || !rent) return undefined;

  const amount = /^(\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)\s*zł(?:\s*\/\s*miesiąc(?:\s+\(ostatnia oferta\))?)?$/u.exec(rent)?.[1];
  if (!amount) return undefined;

  const baseRent = Number(amount.replace(/\s/g, ""));
  if (baseRent <= 0 || !Number.isSafeInteger(baseRent + pricing.administrativeCharge)) return undefined;

  return { ...pricing, baseRent };
}
