export const christmasGiftCampaign = {
  id: "christmas-gift-2026",
  expiresAt: Date.parse("2027-01-01T00:00:00+01:00"),
} as const;

export function isChristmasGiftExpired(now = Date.now()) {
  return now >= christmasGiftCampaign.expiresAt;
}
