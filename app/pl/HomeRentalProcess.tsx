"use client";

import { useState } from "react";
import { Container } from "../../components/layout/Container";
import { englishRentalStages } from "../en/home-copy";
import { russianRentalStages } from "../ru/home-copy";
import styles from "./home.module.css";

const polishStages = [
  {
    title: "Umowa z agencją",
    activities: [
      "Ustalenie warunków współpracy",
      "Wybór modelu płatności: Najem Solo lub Najem Split",
      "Podpisanie umowy pośrednictwa wyłącznie na zasadzie wyłączności",
      "Dostęp do Strefy Najmu",
    ],
  },
  {
    title: "Przygotowanie mieszkania",
    activities: [
      "Rekomendacje dotyczące przygotowania i aranżacji mieszkania",
      "Sesja fotograficzna",
      "Nagranie wideo",
      { text: "Przygotowanie rzutu 2D", href: "/pl/rzut-mieszkania" },
      "Wirtualny spacer 3D (dodatkowo płatny)",
    ],
  },
  {
    title: "Publikacja ogłoszenia",
    activities: [
      "Przygotowanie opisu nieruchomości",
      "Przygotowanie materiałów reklamowych",
      "Publikacja na portalach nieruchomości",
      "Promocja i aktualizacja ogłoszenia",
    ],
  },
  {
    title: "Poszukiwanie najemcy",
    activities: [
      "Obsługa zapytań",
      "Kontakt z zainteresowanymi",
      "Organizacja i przeprowadzanie prezentacji mieszkania",
      "Dobór odpowiednich kandydatów",
      "Akceptacja najemcy przez właściciela",
    ],
  },
  {
    title: "Umowa najmu",
    activities: [
      "Ustalenie warunków najmu",
      "Ustalenie wysokości kaucji i zasad płatności",
      { text: "Indywidualne przygotowanie umowy z uwzględnieniem oczekiwań właściciela i specyfiki nieruchomości", href: "/pl/umowa-najmu" },
      "Uzgodnienie treści umowy z najemcą",
      "Podpisanie umowy najmu",
    ],
  },
  {
    title: "Przekazanie mieszkania",
    activities: [
      "Przygotowanie protokołu zdawczo-odbiorczego",
      "Dokumentacja fotograficzna stanu mieszkania",
      "Odczyt i zapis stanów liczników",
      "Przekazanie kluczy najemcy",
      "Udostępnienie dokumentacji w Strefie Najmu",
    ],
  },
  {
    title: "Wsparcie po wynajmie",
    activities: [
      "14 dni dodatkowego wsparcia w cenie pośrednictwa",
      "Dostęp do dokumentów, rozliczeń i historii współpracy w Strefie Najmu",
      "Możliwość korzystania ze wsparcia przez cały okres najmu w ramach usługi Asystent Najmu",
      "Asystent Najmu: 5% bazowego czynszu najmu miesięcznie (brutto)",
    ],
  },
];

const copy = {
  pl: {
    stages: polishStages,
    title: "Jak to działa?",
    subtitle: "7 etapów wynajmu mieszkania w Warszawie",
    instruction: "Kliknij wybrany etap, aby dowiedzieć się więcej.",
    cta: "Zobacz pełny zakres obsługi wynajmu",
  },
  ru: {
    stages: russianRentalStages,
    title: "Как это работает?",
    subtitle: "7 этапов сдачи квартиры в Варшаве",
    instruction: "Выберите интересующий этап, чтобы узнать подробности.",
    cta: "Посмотреть полный объём услуг для собственника",
  },
  en: {
    stages: englishRentalStages,
    title: "How Does It Work?",
    subtitle: "7 Steps to Letting Your Apartment in Warsaw",
    instruction: "Select a stage to learn more.",
    cta: "Explore Our Full Letting Service",
  },
};

type StageActivity = string | { text: string; href: string };

function StageActivities({ activities }: { activities: StageActivity[] }) {
  return (
    <ul role="list" className="grid gap-1.5 text-sm leading-relaxed text-neutral-200/90 sm:text-base">
      {activities.map((activity) => {
        const text = typeof activity === "string" ? activity : activity.text;
        return (
          <li key={text} className="flex items-start gap-2">
            <span aria-hidden="true" className="shrink-0 text-amber-300">✓</span>
            <span className="min-w-0 break-words">
              {typeof activity === "string" ? text : (
                <a href={activity.href} className="underline decoration-amber-200/50 underline-offset-4 hover:text-white">{text}</a>
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

const sharedPanelId = "rental-process-details";

export default function HomeRentalProcess({ locale = "pl" }: { locale?: keyof typeof copy }) {
  const text = copy[locale];
  const stages = text.stages.map((stage, index) => ({
    ...stage,
    number: String(index + 1).padStart(2, "0"),
  }));
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeStage = activeIndex === null ? null : stages[activeIndex];

  return (
    <section
      id="jak-to-dziala"
      aria-labelledby="process-title"
      className={`scroll-mt-20 ${styles.section} ${styles.processSection}`}
    >
      <Container>
        <h2 id="process-title" className={styles.sectionHeading}>{text.title}</h2>
        <p className="mt-2 text-lg font-semibold">{text.subtitle}</p>
        <p className="mt-1 text-sm text-[#0C2D3A]/80">{text.instruction}</p>

        <ol role="list" className="mt-5 grid gap-2 xl:grid-cols-7 xl:gap-3">
          {stages.map(({ title, activities, number }, index) => {
            const isOpen = activeIndex === index;
            const buttonId = `rental-process-stage-${number}`;
            const inlinePanelId = `${buttonId}-details`;

            return (
              <li
                key={number}
                className={`min-w-0 border bg-[#0A2530] text-white motion-safe:transition-colors ${styles.panel} ${isOpen ? "border-amber-300/60" : "border-transparent hover:border-amber-300/30"}`}
              >
                <h3 className="xl:h-full">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${inlinePanelId} ${sharedPanelId}`}
                    onClick={() => setActiveIndex((current) => current === index ? null : index)}
                    className="flex min-h-14 w-full items-center gap-x-3 rounded-2xl px-4 py-2 text-left xl:grid xl:h-full xl:grid-cols-[1fr_auto] xl:content-start xl:gap-y-2 xl:px-3 xl:py-4"
                  >
                    <span className="font-serif text-2xl font-normal leading-tight text-amber-300 tabular-nums xl:text-4xl">{number}</span>
                    <span className="min-w-0 flex-1 break-words font-semibold leading-snug xl:order-last xl:col-span-2">{title}</span>
                    <span aria-hidden="true" className="shrink-0 text-lg leading-none text-amber-300">{isOpen ? "−" : "+"}</span>
                  </button>
                </h3>
                <div
                  id={inlinePanelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-4 pb-4 xl:hidden"
                >
                  <StageActivities activities={activities} />
                </div>
              </li>
            );
          })}
        </ol>

        <div className="hidden xl:block">
          <div
            id={sharedPanelId}
            role="region"
            aria-labelledby={activeStage ? `rental-process-stage-${activeStage.number}` : undefined}
            hidden={!activeStage}
            className={`mt-3 bg-[#0A2530] p-5 text-white ${styles.panel}`}
          >
            {activeStage && (
              <>
                <h3 className="mb-3 flex items-baseline gap-3 font-semibold">
                  <span className={`tabular-nums ${styles.stepNumber}`}>{activeStage.number}</span>
                  {activeStage.title}
                </h3>
                <StageActivities activities={activeStage.activities} />
              </>
            )}
          </div>
        </div>

        <a href={`/${locale}/landlord#process`} className={`mt-2 ${styles.textLink}`}>
          {text.cta} <span aria-hidden="true">→</span>
        </a>
      </Container>
    </section>
  );
}
