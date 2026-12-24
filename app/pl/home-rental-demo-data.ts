import { demoOwnerData } from "./owner-demo/demo-data";

const daysToFindTenants = 6;
const rental = {
  brokerageAgreementSignedOn: "2026-11-11",
  tenantsFoundOn: "2026-11-17",
  durationLabel: `Najemcy znalezieni w ${daysToFindTenants} dni`,
  agreementSignedOn: "2026-11-18",
  handoverOn: "2026-11-28",
  moveInOn: "2026-12-01",
};

const chronology = [
  {
    date: rental.moveInOn,
    message: "Wprowadzenie się najemców do mieszkania.",
    messageRu: "Заселение арендаторов в квартиру.",
    messageEn: "The tenants moved into the apartment.",
  },
  {
    date: rental.handoverOn,
    message: "Przekazanie mieszkania, sporządzenie protokołu zdawczo-odbiorczego i dokumentacji fotograficznej stanu lokalu.",
    messageRu: "Передача квартиры, составление акта приёма-передачи и фотофиксация состояния недвижимости.",
    messageEn: "Property handover completed, including the handover report and photographic documentation of the property’s condition.",
  },
  {
    date: rental.agreementSignedOn,
    message: "Podpisanie umowy najmu.",
    messageRu: "Подписание договора аренды.",
    messageEn: "The rental agreement was signed.",
  },
  {
    date: rental.tenantsFoundOn,
    viewingTime: "12:00",
    message: "piąta prezentacja nieruchomości. Znaleziono odpowiednich najemców.",
    messageRu: "пятый показ недвижимости. Найдены подходящие арендаторы.",
    messageEn: "Fifth property viewing. Suitable tenants were found.",
  },
  {
    date: rental.tenantsFoundOn,
    message: "Opracowanie planu przygotowania i usprawnień mieszkania przed wydaniem najemcom.",
    messageRu: "Разработка плана подготовки и улучшения квартиры перед передачей арендаторам.",
    messageEn: "A preparation and improvement plan was developed before handing the property over to the tenants.",
  },
  {
    date: "2026-11-16",
    viewingTime: "10:00",
    message: "czwarta prezentacja nieruchomości.",
    messageRu: "четвёртый показ недвижимости.",
    messageEn: "Fourth property viewing.",
  },
  {
    date: "2026-11-13",
    viewingTime: "21:00",
    message: "trzecia prezentacja nieruchomości.",
    messageRu: "третий показ недвижимости.",
    messageEn: "Third property viewing.",
  },
  {
    date: "2026-11-13",
    viewingTime: "17:30",
    message: "druga prezentacja nieruchomości.",
    messageRu: "второй показ недвижимости.",
    messageEn: "Second property viewing.",
  },
  {
    date: "2026-11-13",
    viewingTime: "17:00",
    message: "pierwsza prezentacja nieruchomości.",
    messageRu: "первый показ недвижимости.",
    messageEn: "First property viewing.",
  },
  {
    date: "2026-11-13",
    message: "Aktualizacja zdjęć i materiału wideo oraz pomyślna weryfikacja dokumentów nieruchomości.",
    messageRu: "Обновление фотографий и видеоматериалов, успешная проверка документов на недвижимость.",
    messageEn: "Property photographs and video materials were updated, and property documents were successfully verified.",
  },
  {
    date: rental.brokerageAgreementSignedOn,
    message: "Podpisanie umowy pośrednictwa.",
    messageRu: "Подписание договора с агентством недвижимости.",
    messageEn: "The brokerage agreement was signed.",
  },
];

const viewings = chronology.flatMap(({ date, viewingTime }) =>
  viewingTime ? [{ date, time: viewingTime, status: "Odbyta" }] : [],
);

const { settlement } = demoOwnerData;
// This fictional tenancy is handed over on 28 November. Its first commission
// payment is due on 1 December, three days after handover, then monthly.
const firstDueOn = new Date(rental.moveInOn);
const installments = settlement.installments.map((installment, index) => ({
  ...installment,
  dueOn: new Date(Date.UTC(firstDueOn.getUTCFullYear(), firstDueOn.getUTCMonth() + index, firstDueOn.getUTCDate()))
    .toISOString().slice(0, 10),
}));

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

export const homeRentalDemoRuData = {
  ...homeRentalDemoData,
  rental: { ...rental, durationLabel: `Арендаторы найдены за ${daysToFindTenants} дней` },
  statisticsSourceLabel: "Источник",
  updatesTitle: "История работы",
  updates: chronology.map(({ date, viewingTime, messageRu }) => ({
    date,
    message: viewingTime ? `${viewingTime} - ${messageRu}` : messageRu,
  })),
  documentationPhoto: { ...homeRentalDemoData.documentationPhoto, alt: "Фотофиксация состояния квартиры" },
};

export const homeRentalDemoEnData = {
  ...homeRentalDemoData,
  rental: {
    ...rental,
    brokerageAgreementLabel: "Brokerage Agreement Signed",
    durationLabel: `Tenants found in ${daysToFindTenants} days`,
  },
  statisticsSourceLabel: "Source",
  updatesTitle: "Activity Updates",
  updates: chronology.map(({ date, viewingTime, messageEn }) => ({
    date,
    message: viewingTime ? `${viewingTime} - ${messageEn}` : messageEn,
  })),
  documentationPhoto: { ...homeRentalDemoData.documentationPhoto, alt: "Property Condition Documentation" },
};

export const homeRentalDemoDataByLocale = {
  pl: homeRentalDemoData,
  ru: homeRentalDemoRuData,
  en: homeRentalDemoEnData,
};
