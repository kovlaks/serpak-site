export type EpcLocale = "pl" | "ru" | "en";

/** Standard gross retail prices (PLN, VAT included). */
export const APARTMENT_PRICE = 149;
export const HOUSE_PRICE = 249;
export const ADVANCE = 50;

export const EPC_PRICES = [
  { type: "flat", total: APARTMENT_PRICE, advance: ADVANCE, balance: APARTMENT_PRICE - ADVANCE },
  { type: "house", total: HOUSE_PRICE, advance: ADVANCE, balance: HOUSE_PRICE - ADVANCE },
] as const;

export function formatPrice(amount: number, locale: EpcLocale) {
  return locale === "en" ? `PLN\u00a0${amount}` : `${amount}\u00a0zł`;
}
