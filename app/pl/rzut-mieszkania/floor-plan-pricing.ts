/** Public Warsaw gross prices, not a rent-related or per-m² formula. */
export const ADVANCE = 50;
export const floorPlanBrackets = [
  { upper: 30, price: 150 },
  { upper: 50, price: 200 },
  { upper: 70, price: 250 },
  { upper: 100, price: 300 },
  { upper: 150, price: 400 },
  { upper: 200, price: 500 },
  { upper: 250, price: 600 },
  { upper: 300, price: 700 },
] as const;
export type Bracket = (typeof floorPlanBrackets)[number];
export type FloorPlanLocale = "pl" | "ru" | "en";
export const DEFAULT_AREA = "50";

/** Exact validated hundredths of m². No coercion, binary-float thresholds or rounding. */
export function parseArea(value: string): number | null {
  const match = /^(\d+)(?:[.,](\d{1,2}))?$|^([.,])(\d{1,2})$/.exec(value);
  if (!match || match[0] !== value) return null;
  const cents = Number((match[1] ?? "0") + (match[2] ?? match[4] ?? "").padEnd(2, "0"));
  return Number.isSafeInteger(cents) && cents > 0 ? cents : null;
}
export function floorPlanQuote(value: string) {
  const hundredths = parseArea(value);
  if (hundredths === null) return { kind: "invalid" } as const;
  const index = floorPlanBrackets.findIndex(({upper}) => hundredths <= upper * 100);
  if (index < 0) return { kind: "individual", hundredths } as const;
  const bracket = floorPlanBrackets[index];
  return { kind: "standard", hundredths, index, bracket, total: bracket.price, advance: ADVANCE, remaining: bracket.price - ADVANCE } as const;
}
export function formatPrice(price: number, locale: FloorPlanLocale) {
  return locale === "en" ? `PLN\u00a0${price}` : `${price}\u00a0zł`;
}
export function bracketLabel(index: number, locale: FloorPlanLocale) {
  const upper = floorPlanBrackets[index]?.upper;
  const lower = floorPlanBrackets[index - 1]?.upper;
  if (upper === undefined) {
    const max = floorPlanBrackets[floorPlanBrackets.length - 1].upper;
    return { pl: `Powyżej ${max}\u00a0m²`, ru: `Свыше ${max}\u00a0м²`, en: `Over ${max}\u00a0m²` }[locale];
  }
  if (lower === undefined) return { pl: `Powyżej 0 do ${upper}\u00a0m² włącznie`, ru: `Свыше 0 до ${upper}\u00a0м² включительно`, en: `Over 0 up to ${upper}\u00a0m² inclusive` }[locale];
  return { pl: `Powyżej ${lower} do ${upper}\u00a0m² włącznie`, ru: `Свыше ${lower} до ${upper}\u00a0м² включительно`, en: `Over ${lower} up to ${upper}\u00a0m² inclusive` }[locale];
}
