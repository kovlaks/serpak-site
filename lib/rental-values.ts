export function isRentalRecordId(value: unknown): value is string {
  return typeof value === "string" && /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(value);
}

export function validateRentalText(value: unknown, limit: number, { multiline = false } = {}) {
  if (typeof value !== "string") return null;
  const controls = multiline ? /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]/ : /[\u0000-\u001f\u007f-\u009f]/;
  const text = value.trim();
  // Block spreadsheet formulas even if the workbook is later exported as CSV.
  return text && text.length <= limit && !controls.test(value) && !/^[=+\-@]/.test(text) ? text : null;
}

export function invalidWorkbook() {
  return new Error("Invalid rental workbook configuration");
}

export function readText(value: unknown, limit: number, multiline = false) {
  if (typeof value !== "string" || value.length > limit) return null;
  const controls = multiline ? /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]/ : /[\u0000-\u001f\u007f-\u009f]/;
  return !controls.test(value) && value.trim() ? value.trim() : null;
}

export function readDate(value: unknown) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const time = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(time.getTime()) && time.toISOString().slice(0, 10) === value ? value : null;
}

export function readTimestamp(value: unknown) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(value)) return null;
  const time = new Date(value);
  const canonical = value.length === 20 ? `${value.slice(0, -1)}.000Z` : value;
  return Number.isFinite(time.getTime()) && time.toISOString() === canonical ? canonical : null;
}

export function readMoney(value: unknown) {
  if (typeof value !== "number" && typeof value !== "string") return null;
  // Eight whole PLN digits keeps conversions into integer minor units exact and bounded.
  const amount = /^(0|[1-9][0-9]{0,7})(?:\.([0-9]{1,2}))?$/.exec(String(value));
  return amount ? Number(amount[1]) * 100 + Number((amount[2] ?? "").padEnd(2, "0")) : null;
}
