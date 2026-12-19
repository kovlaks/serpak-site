export const detailInstallmentCount = 12;

export function parseDetailGrosze(value: string) {
  const clean = value.trim();
  if (!/^(?:\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)(?:[.,]\d{1,2})?$/.test(clean)) return null;
  const [whole, fraction = ""] = clean.replace(/[ \u00a0\u202f]/g, "").split(/[.,]/);
  const grosze = Number(whole + fraction.padEnd(2, "0"));
  // Stay within an exact two-way conversion to the widget's zł state.
  return Number.isSafeInteger(grosze) && grosze <= 99_999_999_999 ? grosze : null;
}

export function detailAmount(grosze: number, locale: "pl" | "ru" | "en") {
  const whole = String(Math.floor(grosze / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
  const fraction = grosze % 100;
  return fraction ? whole + (locale === "en" ? "." : ",") + String(fraction).padStart(2, "0") : whole;
}

export function detailSchedule(grosze: number) {
  const first = Math.min(Math.round(grosze / detailInstallmentCount), Math.floor(grosze / (detailInstallmentCount - 1)));
  return Array.from({ length: detailInstallmentCount }, (_, index) =>
    index < detailInstallmentCount - 1 ? first : grosze - (detailInstallmentCount - 1) * first,
  );
}
