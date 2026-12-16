export const variableCategories = {
  administrative: "Opłaty administracyjne",
  electricity: "Energia elektryczna",
  internet: "Internet",
  other: "Inna uzgodniona opłata",
} as const;

export type VariableCategory = keyof typeof variableCategories;
export type PaymentKind = "charge" | "supplement" | "credit";

export type VariablePayment = {
  kind: PaymentKind;
  periodFrom: string;
  periodTo: string;
  documentUrl?: string;
  reference?: string;
};

export function requiresStatement(category: string, kind: PaymentKind) {
  return category === "administrative" || category === "electricity" || kind !== "charge";
}

export function billingPeriod(from: string, to: string) {
  if (!to) return from.split("-").reverse().join("/");
  const format = (date: string) => date.split("-").reverse().join(".");
  return `${format(from)} – ${format(to)}`;
}

export function transferTitle(category: VariableCategory, from: string, to: string, kind: PaymentKind) {
  if (kind === "credit") return "";
  const prefix = kind === "supplement" ? "DOPŁATA – " : "";
  return `${prefix}${variableCategories[category].toUpperCase()} ZA ${billingPeriod(from, to)}`;
}

export function isVariableCategory(value: unknown): value is VariableCategory {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(variableCategories, value);
}
