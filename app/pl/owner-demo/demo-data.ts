const monthlyInstallment = 400;
const installmentCount = 12;
const paidInstallments = 2;

const installments = Array.from({ length: installmentCount }, (_, index) => ({
  number: index + 1,
  dueOn: new Date(Date.UTC(2026, 10 + index, 1)).toISOString().slice(0, 10),
  amount: monthlyInstallment,
  paid: index < paidInstallments,
}));

export const demoOwnerData = {
  rental: {
    brokerageAgreementSignedOn: "2026-11-01",
    tenantsFoundOn: "2026-11-08",
    durationLabel: "Najemcy znalezieni w 7 dni",
  },
  settlement: {
    monthlyInstallment,
    installments,
    total: monthlyInstallment * installmentCount,
    paid: monthlyInstallment * paidInstallments,
    remaining: monthlyInstallment * (installmentCount - paidInstallments),
    next: installments[paidInstallments],
  },
  documents: ["Umowa pośrednictwa.pdf", "Umowa najmu.pdf", "Protokół zdawczo-odbiorczy.pdf"],
  statistics: [
    { label: "Wyświetlenia ogłoszeń", value: 480 },
    { label: "Zapytania", value: 18 },
    { label: "Umówione prezentacje", value: 6 },
    { label: "Odbyte prezentacje", value: 5 },
  ],
  viewings: [
    { date: "2026-11-08", time: "13:00", status: "Odbyta" },
    { date: "2026-11-07", time: "16:30", status: "Odbyta" },
    { date: "2026-11-06", time: "17:15", status: "Odwołana" },
  ],
  updates: [
    { date: "2026-11-15", message: "Przekazanie mieszkania najemcom." },
    { date: "2026-11-10", message: "Podpisanie umowy najmu." },
    { date: "2026-11-08", message: "Znaleziono odpowiednich najemców." },
    { date: "2026-11-02", message: "Publikacja ogłoszenia." },
  ],
  photos: [
    { url: "/owner-demo/salon.webp", alt: "Salon · plansza demonstracyjna" },
    { url: "/owner-demo/kuchnia.webp", alt: "Kuchnia · plansza demonstracyjna" },
    { url: "/owner-demo/lazienka.webp", alt: "Łazienka · plansza demonstracyjna" },
  ],
};
