import { demoOwnerData } from "./owner-demo/demo-data";

const rental = {
  brokerageAgreementSignedOn: "2026-11-11",
  tenantsFoundOn: "2026-11-17",
  durationLabel: "Najemcy znalezieni w 6 dni",
  agreementSignedOn: "2026-11-18",
  handoverOn: "2026-11-28",
  moveInOn: "2026-12-01",
};

const chronology = [
  { date: rental.moveInOn, message: "Wprowadzenie się najemców do mieszkania." },
  {
    date: rental.handoverOn,
    message: "Przekazanie mieszkania, sporządzenie protokołu zdawczo-odbiorczego i dokumentacji fotograficznej stanu lokalu.",
  },
  { date: rental.agreementSignedOn, message: "Podpisanie umowy najmu." },
  {
    date: rental.tenantsFoundOn,
    viewingTime: "12:00",
    message: "piąta prezentacja nieruchomości. Znaleziono odpowiednich najemców.",
  },
  {
    date: rental.tenantsFoundOn,
    message: "Opracowanie planu przygotowania i usprawnień mieszkania przed wydaniem najemcom.",
  },
  { date: "2026-11-16", viewingTime: "10:00", message: "czwarta prezentacja nieruchomości." },
  { date: "2026-11-13", viewingTime: "21:00", message: "trzecia prezentacja nieruchomości." },
  { date: "2026-11-13", viewingTime: "17:30", message: "druga prezentacja nieruchomości." },
  { date: "2026-11-13", viewingTime: "17:00", message: "pierwsza prezentacja nieruchomości." },
  {
    date: "2026-11-13",
    message: "Aktualizacja zdjęć i materiału wideo oraz pomyślna weryfikacja dokumentów nieruchomości.",
  },
  { date: rental.brokerageAgreementSignedOn, message: "Podpisanie umowy pośrednictwa." },
];

const viewings = chronology.flatMap(({ date, viewingTime }) =>
  viewingTime ? [{ date, time: viewingTime, status: "Odbyta" }] : [],
);

const { settlement } = demoOwnerData;
const installments = settlement.installments.map((installment, index) =>
  index === 0 ? { ...installment, dueOn: rental.brokerageAgreementSignedOn } : installment,
);

export const homeRentalDemoData = {
  ...demoOwnerData,
  rental,
  settlement: { ...settlement, installments, next: installments[settlement.next.number - 1] },
  statistics: [
    { label: "Wyświetlenia ogłoszeń", value: 370 },
    { label: "Umówione prezentacje", value: viewings.length },
    { label: "Odbyte prezentacje", value: viewings.length },
  ],
  statisticsSource: "OLX",
  statisticsSourceLabel: "Źródło",
  viewings,
  updates: chronology.map(({ date, viewingTime, message }) => ({
    date,
    message: viewingTime ? `Godz. ${viewingTime} - ${message}` : message,
  })),
  photos: [
    { url: "/owner-demo/salon.webp", alt: "Salon" },
    { url: "/owner-demo/kuchnia.webp", alt: "Kuchnia" },
    { url: "/owner-demo/lazienka.webp", alt: "Łazienka" },
  ],
  documentationPhoto: { url: "/owner-demo/dokumentacja.webp", alt: "Dokumentacja stanu mieszkania" },
};
