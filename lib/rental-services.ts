export type RentalRole = "owner" | "tenant";

const serviceIds = [
  "assistant", "repairs", "cleaning", "owner-insurance", "annex", "renewal", "handover",
  "find-tenant", "tour-3d", "plan-2d", "tenant-insurance", "find-home",
] as const;

export type RentalServiceId = typeof serviceIds[number];

export type RentalServiceOverride = {
  propertyId: string;
  role: RentalRole;
  serviceId: RentalServiceId;
  enabled?: boolean;
  order?: number;
  priceGrosz?: number;
  quotation?: boolean;
  discountPercent?: number;
  priceNote?: string;
  partner?: boolean;
};

export type RentalService = {
  id: RentalServiceId;
  title: string;
  description: string;
  priceLabel: string;
  priceNote?: string;
  monthlyAmountGrosz?: number;
  partner: boolean;
  links?: readonly { href: string; label: string }[];
};

type ServiceDefinition = Omit<RentalService, "priceLabel" | "partner"> & {
  priceLabel?: string;
  partner?: boolean;
};

const ownerServices: readonly ServiceDefinition[] = [
  {
    id: "assistant",
    title: "Asystent Najmu",
    description: "Bieżące wsparcie właściciela w sprawach związanych z wynajmowaną nieruchomością.",
    priceLabel: "5% bazowego miesięcznego czynszu najmu brutto",
    links: [{ href: "/pl/asystent-najmu", label: "Zakres usługi Asystent Najmu" }],
  },
  {
    id: "repairs",
    title: "Organizacja napraw i serwisu",
    description: "Organizacja napraw domowych, prac hydraulicznych i elektrycznych, serwisu AGD oraz drobnych prac technicznych.",
    priceNote: "Koordynacja objęta Twoją umową Asystent Najmu jest rozliczana w ramach tej umowy.",
    partner: true,
  },
  {
    id: "cleaning",
    title: "Profesjonalne sprzątanie",
    description: "Sprzątanie bieżące i generalne, mycie okien oraz przygotowanie mieszkania do odbioru.",
    partner: true,
  },
  {
    id: "owner-insurance",
    title: "Ubezpieczenie najmu",
    description: "Możliwość skorzystania z rozwiązań ubezpieczeniowych dla właścicieli nieruchomości oferowanych przez naszych partnerów.",
    partner: true,
  },
  {
    id: "annex",
    title: "Aneks do umowy najmu",
    description: "Pomoc w przygotowaniu aneksu uwzględniającego uzgodnione zmiany warunków najmu.",
  },
  {
    id: "renewal",
    title: "Przedłużenie umowy najmu",
    description: "Wsparcie w uzgodnieniu warunków dalszego najmu oraz przygotowaniu dokumentów potrzebnych do przedłużenia umowy.",
  },
  {
    id: "handover",
    title: "Odbiór mieszkania i rozliczenie kaucji",
    description: "Odbiór mieszkania po zakończeniu najmu, sporządzenie protokołu, weryfikacja stanu nieruchomości oraz pomoc w rozliczeniu kaucji.",
  },
  {
    id: "find-tenant",
    title: "Poszukiwanie nowego najemcy",
    description: "Pomoc w ponownym wynajęciu mieszkania i znalezieniu nowego najemcy.",
    priceLabel: "100% bazowego miesięcznego czynszu najmu brutto przed ewentualnym rabatem",
    priceNote: "Możliwość uzyskania rabatu przy ponownym wynajmie, zgodnie z warunkami umowy pośrednictwa.",
    links: [
      { href: "/pl/najem-solo", label: "Najem Solo" },
      { href: "/pl/najem-split", label: "Najem Split" },
    ],
  },
  {
    id: "tour-3d",
    title: "Wirtualny spacer 3D",
    description: "Interaktywna prezentacja wnętrza nieruchomości.",
    priceLabel: "Od 500 zł brutto",
    links: [{ href: "/pl/spacer-3d", label: "Zakres usługi Wirtualny spacer 3D" }],
  },
  {
    id: "plan-2d",
    title: "Rzut mieszkania 2D",
    description: "Czytelny plan układu pomieszczeń nieruchomości.",
    links: [{ href: "/pl/rzut-mieszkania", label: "Zakres usługi Rzut mieszkania 2D" }],
  },
];

const tenantServices: readonly ServiceDefinition[] = [
  {
    id: "repairs",
    title: "Organizacja napraw i serwisu",
    description: "Organizacja napraw domowych, serwisu AGD i drobnych prac technicznych.",
    partner: true,
  },
  {
    id: "cleaning",
    title: "Profesjonalne sprzątanie",
    description: "Sprzątanie bieżące i generalne, mycie okien oraz sprzątanie przed wyprowadzką.",
    partner: true,
  },
  {
    id: "tenant-insurance",
    title: "Ubezpieczenie najemcy",
    description: "Możliwość skorzystania z rozwiązań ubezpieczeniowych dla najemców, w tym OC najemcy, oferowanych przez naszych partnerów.",
    partner: true,
  },
  {
    id: "find-home",
    title: "Poszukiwanie nowego mieszkania",
    description: "Pomoc w znalezieniu kolejnego mieszkania dopasowanego do Twoich potrzeb.",
    priceNote: "Obowiązują warunki cenowe określone w Twojej umowie i w ofercie dotyczącej wybranego mieszkania.",
  },
];

const catalogues = { owner: ownerServices, tenant: tenantServices };
const quotationLabel = "Wycena indywidualna";
const pilotProperty = "01U-1126";

export function isRentalServiceId(value: unknown): value is RentalServiceId {
  return typeof value === "string" && serviceIds.some((id) => id === value);
}

export function isRentalServiceAvailableForRole(role: RentalRole, id: RentalServiceId) {
  return catalogues[role].some((service) => service.id === id);
}

export function formatRentalPrice(grosz: number) {
  return `${new Intl.NumberFormat("pl-PL", {
    maximumFractionDigits: 2,
    minimumFractionDigits: grosz % 100 ? 2 : 0,
  }).format(grosz / 100)} zł`;
}

function readPrice(price: number | undefined) {
  return typeof price === "number" && Number.isSafeInteger(price) && price >= 0 ? price : undefined;
}

function servicePrice(
  service: ServiceDefinition,
  propertyId: string,
  rentGrosz: number | undefined,
  override: RentalServiceOverride | undefined,
) {
  const pilotTour = propertyId === pilotProperty && service.id === "tour-3d";
  const pilotPlan = propertyId === pilotProperty && service.id === "plan-2d";
  const configuredPrice = readPrice(override?.priceGrosz);
  const pilotPrice = pilotTour ? 50_000 : pilotPlan ? 0 : undefined;
  const price = override?.quotation ? undefined : configuredPrice ?? pilotPrice;
  let priceLabel = override?.quotation ? quotationLabel : service.priceLabel ?? quotationLabel;

  if (price !== undefined) {
    priceLabel = price === 0 ? "0 zł" : `${formatRentalPrice(price)} brutto`;
    if (service.id === "assistant") priceLabel += " miesięcznie";
  }

  const rent = readPrice(rentGrosz);
  const monthlyAmountGrosz = service.id === "assistant" && price === undefined && !override?.quotation && rent !== undefined
    ? Math.round(rent / 20)
    : undefined;
  const discount = override?.discountPercent;
  const discountNote = typeof discount === "number" && Number.isInteger(discount) && discount > 0 && discount <= 100 && price !== undefined
    ? `Indywidualny rabat dla Ciebie: ${discount}%.`
    : undefined;
  const planNote = pilotPlan && price === 0 ? "Indywidualna oferta dla tej nieruchomości." : undefined;
  const priceNote = [service.priceNote, planNote, discountNote, override?.priceNote?.trim()]
    .filter(Boolean).join(" ") || undefined;

  return { priceLabel, priceNote, monthlyAmountGrosz };
}

export function getRentalServices(
  propertyId: string,
  role: RentalRole,
  rentGrosz?: number,
  overrides: readonly RentalServiceOverride[] = [],
): RentalService[] {
  const configured = new Map(overrides
    .filter((override) => override.propertyId === propertyId && override.role === role)
    .map((override) => [override.serviceId, override] as const));

  return catalogues[role].map((definition, index) => {
    const override = configured.get(definition.id);
    if (override?.enabled === false) return [];

    const service: RentalService = {
      ...definition,
      ...servicePrice(definition, propertyId, rentGrosz, override),
      partner: definition.partner === true || override?.partner === true,
    };
    return [{ service, order: override?.order ?? (index + 1) * 10, index }];
  }).flat().sort((left, right) => left.order - right.order || left.index - right.index)
    .map(({ service }) => service);
}
