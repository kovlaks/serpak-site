const canonicalIdentifier = /^[0-9]{2}[A-Z]-[0-9]{4}$/;
const userIdentifier = /^[0-9]{2}[A-Za-z][/-][0-9]{4}$/;

// Stored identifiers must use exact case and contain no surrounding whitespace.
export function parsePropertyIdentifier(value: unknown): string | null {
  if (typeof value !== "string" || value.length !== 8) return null;
  const identifier = value.replace("/", "-");
  return canonicalIdentifier.test(identifier) ? identifier : null;
}

export function normalizePropertyIdentifier(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const identifier = value.trim();
  if (!userIdentifier.test(identifier)) return null;
  return parsePropertyIdentifier(identifier.toUpperCase());
}
