import { demoOwnerData } from "./demo-data";

const rent = 4800;
const adminFee = 650;

const rental = {
  status: "Wynajęte",
  brokerageAgreementSignedOn: "2026-10-12",
  tenantsFoundOn: "2026-10-19",
  durationLabel: "Najemcy znalezieni w 7 dni",
  agreementSignedOn: "2026-10-21",
  handoverOn: "2026-10-30",
  moveInOn: "2026-11-01",
};

const viewings = [
  {
    date: "2026-10-14",
    time: "16:30",
    status: "Odbyta",
    feedback: "Pierwsza prezentacja mieszkania.",
  },
  {
    date: "2026-10-15",
    time: "18:00",
    status: "Odbyta",
    feedback: "Druga prezentacja mieszkania.",
  },
  {
    date: "2026-10-16",
    time: "17:00",
    status: "Odbyta",
    feedback: "Trzecia prezentacja mieszkania.",
  },
  {
    date: "2026-10-17",
    time: "10:30",
    status: "Odbyta",
    feedback: "Czwarta prezentacja mieszkania.",
  },
  {
    date: "2026-10-18",
    time: "14:00",
    status: "Odwołana",
    feedback: "Prezentacja odwołana przez zainteresowanego.",
  },
  {
    date: rental.tenantsFoundOn,
    time: "12:30",
    status: "Odbyta",
    feedback: "Piąta prezentacja. Znaleziono odpowiednich najemców.",
  },
];

export const fullDemoOwnerData = {
  property: {
    name: "Mieszkanie demonstracyjne",
    location: "Warszawa, Polska",
    id: "DEMO",
    type: "Mieszkanie",
    rooms: 2,
    areaSqm: 46,
    rent,
    adminFee,
    totalMonthly: rent + adminFee,
    deposit: 4800,
    tenantCommission: 0,
    packageName: "Najem Split",
    rentalMonths: 12,
  },
  rental,
  settlement: { ...demoOwnerData.settlement, interest: 0 },
  documents: [
    { title: "Umowa pośrednictwa", date: rental.brokerageAgreementSignedOn },
    { title: "Umowa najmu", date: rental.agreementSignedOn },
    { title: "Protokół zdawczo-odbiorczy", date: rental.handoverOn },
    { title: "Dokumentacja fotograficzna", date: rental.handoverOn },
    { title: "Stany liczników", date: rental.handoverOn },
  ],
  statistics: [
    { label: "Wyświetlenia ogłoszeń", value: 480 },
    { label: "Zapytania", value: 18 },
    { label: "Umówione prezentacje", value: viewings.length },
    { label: "Odbyte prezentacje", value: viewings.filter(({ status }) => status === "Odbyta").length },
  ],
  statisticsSource: "OLX",
  statisticsUpdatedAt: rental.tenantsFoundOn,
  viewings,
  updates: [
    {
      date: rental.moveInOn,
      time: "12:00",
      message: "Wprowadzenie się najemców do mieszkania. Rozpoczęcie okresu najmu.",
    },
    {
      date: rental.handoverOn,
      time: "17:30",
      message: "Przekazanie mieszkania najemcom. Sporządzono protokół zdawczo-odbiorczy oraz przekazano klucze.",
    },
    {
      date: rental.handoverOn,
      time: "17:00",
      message: "Wykonano dokumentację fotograficzną stanu mieszkania oraz zapisano stany liczników.",
    },
    {
      date: "2026-10-28",
      time: "14:30",
      message: "Zakończono przygotowanie mieszkania do przekazania najemcom.",
    },
    {
      date: rental.agreementSignedOn,
      time: "18:00",
      message: "Podpisano umowę najmu. Ustalono termin przekazania mieszkania.",
    },
    {
      date: "2026-10-20",
      time: "11:00",
      message: "Opracowano plan przygotowania mieszkania przed wydaniem najemcom.",
    },
    {
      date: rental.tenantsFoundOn,
      time: "12:30",
      message: "Piąta prezentacja mieszkania. Znaleziono odpowiednich najemców.",
    },
    {
      date: "2026-10-18",
      time: "10:00",
      message: "Zaktualizowano informacje w ogłoszeniu i uporządkowano harmonogram prezentacji.",
    },
    {
      date: "2026-10-17",
      time: "10:30",
      message: "Odbyła się czwarta prezentacja nieruchomości.",
    },
    {
      date: "2026-10-16",
      time: "17:00",
      message: "Odbyła się trzecia prezentacja mieszkania.",
    },
    {
      date: "2026-10-16",
      time: "11:30",
      message: "Zaktualizowano zdjęcia w ogłoszeniu. Dodano nowe ujęcia salonu i kuchni.",
    },
    {
      date: "2026-10-15",
      time: "18:00",
      message: "Odbyła się druga prezentacja mieszkania.",
    },
    {
      date: "2026-10-14",
      time: "16:30",
      message: "Odbyła się pierwsza prezentacja mieszkania.",
    },
    {
      date: "2026-10-13",
      time: "15:00",
      message: "Opublikowano ogłoszenie na portalu nieruchomości.",
    },
    {
      date: "2026-10-13",
      time: "11:00",
      message: "Przygotowano opis nieruchomości oraz materiały fotograficzne do ogłoszenia.",
    },
    {
      date: rental.brokerageAgreementSignedOn,
      time: "14:00",
      message: "Podpisano umowę pośrednictwa i rozpoczęto współpracę w ramach Najem Split.",
    },
  ],
  photos: [
    { url: "/owner-demo/salon.webp", alt: "Salon · plansza demonstracyjna" },
    { url: "/owner-demo/kuchnia.webp", alt: "Kuchnia · plansza demonstracyjna" },
    { url: "/owner-demo/sypialnia.webp", alt: "Sypialnia · plansza demonstracyjna" },
    { url: "/owner-demo/lazienka.webp", alt: "Łazienka · plansza demonstracyjna" },
    { url: "/owner-demo/przedpokoj.webp", alt: "Przedpokój · plansza demonstracyjna" },
    { url: "/owner-demo/dokumentacja.webp", alt: "Dokumentacja stanu mieszkania · plansza demonstracyjna" },
  ],
};
