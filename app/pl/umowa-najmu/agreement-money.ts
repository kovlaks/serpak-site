// Public illustration only, not a contractual payment or accounting calculation.
// Preserve the accepted Assistance input grammar and safe integer grosz limit.
export function parseAgreementRent(value: string): number | null {
  const parts = value.match(/^(\d*)(?:[.,](\d{1,2}))?$/);
  if (!parts || value === "") return null;
  const grosze = Number(parts[1] + (parts[2] ?? "").padEnd(2, "0"));
  return Number.isSafeInteger(grosze) ? grosze : null;
}

export function agreementIllustration(rentGrosze: number) {
  // Compute positive half-up directly in integer arithmetic before display.
  // Quotient/remainder avoids unsafe addition near MAX_SAFE_INTEGER.
  const total = 200 + Math.floor(rentGrosze / 2000) + (rentGrosze % 2000 >= 1000 ? 1 : 0);
  const first = Math.floor(total / 2);
  return { total, first, second: total - first };
}
