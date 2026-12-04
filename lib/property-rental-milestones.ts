type PropertyRentalDates = Readonly<{
  brokerageAgreementSignedOn?: string;
  tenantsFoundOn?: string;
}>;

// Optional public milestones keyed by the catalogue's canonical offer number.
const rentalDatesByProperty: ReadonlyMap<string, PropertyRentalDates> = new Map([
  ["01U-1126", {
    brokerageAgreementSignedOn: "2026-11-11",
    tenantsFoundOn: "2026-11-17",
  }],
]);

export function getPropertyRentalDates(offerNumber: string) {
  return rentalDatesByProperty.get(offerNumber);
}

function calendarDay(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000-")) return null;

  const date = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value
    ? null
    : date.getTime() / 86_400_000;
}

export function getTenantAcquisition({
  brokerageAgreementSignedOn,
  tenantsFoundOn,
}: PropertyRentalDates = {}) {
  if (!brokerageAgreementSignedOn || !tenantsFoundOn) return null;

  const agreementDay = calendarDay(brokerageAgreementSignedOn);
  const acquisitionDay = calendarDay(tenantsFoundOn);
  if (agreementDay === null || acquisitionDay === null || acquisitionDay < agreementDay) return null;

  const days = acquisitionDay - agreementDay;
  return {
    brokerageAgreementSignedOn,
    tenantsFoundOn,
    durationLabel: `Najemcy znalezieni w ${days} ${days === 1 ? "dzień" : "dni"}`,
  };
}
