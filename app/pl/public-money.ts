import { detailSchedule } from "./detail-commission-money";

/** Public illustrations only. Monetary inputs/outputs remain in grosze;
 * neither the contractual allocation nor precise calculator state is changed. */
export function roundPublicGrosze(grosze: number): number {
  return Math.round(grosze / 100) * 100;
}

export function publicAmount(grosze: number): string {
  return String(roundPublicGrosze(grosze) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
}

export function publicCurrency(grosze: number): string {
  return `${publicAmount(grosze)}\u00a0zł`;
}

/** Round the exact 5% illustration directly, including fractional grosze,
 * without adding a rule to the underlying subscription billing. */
export function publicAssistance(totalGrosze: number): number {
  return Math.round(totalGrosze / 2000) * 100;
}

/** Preserve a stable display schedule across selection of every discount
 * period. Suffix-cumulative differences preserve rounded discount totals.
 * In an unavoidable first-payment half-tie, independent rounding of the first
 * and remaining amounts is incompatible with the rounded total; prioritize
 * the rounded first payment and compensate the second entry once. */
export function publicSchedule(totalGrosze: number): number[] {
  const exact = detailSchedule(totalGrosze);
  const suffix = Array<number>(exact.length + 1).fill(0);
  for (let i = exact.length - 1; i >= 0; i--) {
    suffix[i] = suffix[i + 1] + exact[i];
  }
  const displayed = exact.map((_, i) => roundPublicGrosze(suffix[i]) - roundPublicGrosze(suffix[i + 1]));
  const firstDifference = roundPublicGrosze(exact[0]) - displayed[0];
  displayed[0] += firstDifference;
  displayed[1] -= firstDifference;
  return displayed;
}

/** Illustrative monthly amount, rounded UP only in the summary. The total
 * is the existing whole-PLN public total (in grosze), not a recalculated
 * commission. Individual instalment rows retain their original amounts. */
export function formatPublicSchedule(
  count: number,
  total: number,
  options: { compact?: boolean; locale?: "pl" | "ru" | "en"; currency?: (amount: number) => string } = {},
): string {
  const { compact = false, locale = "pl", currency = publicCurrency } = options;
  if (count <= 0 || total === 0) return currency(total);
  const illustrative = Math.ceil(total / (count * 100)) * 100;
  const exact = count * illustrative === total;
  if (compact) {
    const approximation = { pl: "ok.", ru: "примерно", en: "approx." }[locale];
    return `${count} × ${exact ? "" : `${approximation} `}${currency(illustrative)}`;
  }
  return `${count} × ${currency(illustrative)} ${exact ? "=" : "≈"} ${currency(total)}`;
}

/** A same-base, one-schedule public discount example, not contract accounting.
 * New commission is the rounded standard commission less the rounded precise
 * discount. The groupReconciles flag records whether independent rounding at
 * the first-payment boundary is compatible with the fixed schedule. */
export function publicDiscount(totalGrosze: number, completed: number) {
  const exact = detailSchedule(totalGrosze);
  const schedule = publicSchedule(totalGrosze);
  const total = roundPublicGrosze(totalGrosze);
  const discount = roundPublicGrosze(exact.slice(completed).reduce((sum, value) => sum + value, 0));
  const newTotal = total - discount;
  const oldRemaining = schedule.slice(completed);
  const newSchedule = schedule.slice(0, completed);
  const groupReconciles = oldRemaining.reduce((sum, value) => sum + value, 0) === discount;
  // At the first-payment tie only, align the new example's display with its
  // own rounded total. Do not recalculate the original displayed schedule.
  if (newSchedule.length) {
    const difference = newTotal - newSchedule.reduce((sum, value) => sum + value, 0);
    newSchedule[newSchedule.length - 1] += difference;
  }
  return { total, discount, newTotal, schedule, oldRemaining, newSchedule, groupReconciles };
}
