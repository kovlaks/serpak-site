import { Button } from "../../components/layout/Button";
import { Container } from "../../components/layout/Container";
import { homeRentalDemoData } from "./home-rental-demo-data";
import { HomeRentalDemo } from "./HomeRentalDemo";
import { HomeRentalTablet } from "./HomeRentalTablet";
import { DemoOwnerSections, DemoRentalStatus } from "./owner-demo/DemoOwnerContent";
import { demoOwnerData } from "./owner-demo/demo-data";
import homeStyles from "./home.module.css";
import demoStyles from "./home-rental-zone.module.css";

const copy = {
  pl: {
    eyebrow: "STREFA NAJMU",
    heading: "Twoje mieszkanie pod kontrolą.",
    description: "Dokumenty, rozliczenia i informacje dotyczące najmu w jednym miejscu.",
    features: [
      "Aktualizacje dotyczące przebiegu najmu",
      "Raty i płatności najemcy w jednym miejscu",
      "Dokumenty zawsze pod ręką",
      "Zgłaszanie zapotrzebowania na dodatkowe usługi bezpośrednio z panelu.",
    ],
    terms: "Strefa Najmu jest bezpłatna dla właścicieli, którzy wynajęli mieszkanie przez nas. Dodatkowe usługi są opcjonalne.",
    cta: "Zobacz, jak działa Strefa Najmu",
    widgetHeading: "Przetestuj panel właściciela",
    widgetInstruction: "Kliknij wybraną sekcję i sprawdź, jak działa Strefa Najmu.",
    demoTitle: "Strefa właściciela",
  },
  ru: {
    eyebrow: "ЛИЧНЫЙ КАБИНЕТ",
    heading: "Ваша квартира под контролем.",
    description: "Документы, расчёты и информация об аренде в одном месте.",
    features: [
      "Актуальная информация о ходе аренды",
      "Платежи по комиссии и платежи арендатора в одном месте",
      "Документы всегда под рукой",
      "Возможность запросить дополнительные услуги непосредственно через личный кабинет",
    ],
    terms: "Личный кабинет предоставляется бесплатно собственникам, которые сдали квартиру через наше агентство. Дополнительные услуги предоставляются по желанию.",
    cta: "Узнать, как работает личный кабинет",
    widgetHeading: "Попробуйте кабинет собственника",
    widgetInstruction: "Выберите интересующий раздел и посмотрите, как работает личный кабинет.",
    demoTitle: "Кабинет собственника",
    demoNote: "Демонстрационная версия · Пример данных",
    openDemo: "DEMO — открыть полную демонстрацию кабинета собственника",
  },
  en: {
    eyebrow: "RENTAL PORTAL",
    heading: "Your Property Under Control.",
    description: "Documents, payments and rental information in one place.",
    features: [
      "Updates on your rental progress",
      "Commission instalments and tenant payments in one place",
      "Documents always at hand",
      "Request additional services directly through your portal",
    ],
    terms: "The Rental Portal is free for property owners who let their property through us. Additional services are optional.",
    cta: "See How the Rental Portal Works",
    widgetHeading: "Try the Owner Portal",
    widgetInstruction: "Select a section to see how the Rental Portal works.",
    demoTitle: "Owner Portal",
    demoNote: "Demonstration version · Sample data",
    openDemo: "DEMO — open the full Owner Portal demonstration",
  },
};

function createDemoSettlement(commission: number, base: typeof demoOwnerData.settlement): typeof demoOwnerData.settlement {
  const { installments, next } = base;
  const totalGrosz = commission * 100;
  const monthlyGrosz = Math.round(totalGrosz / installments.length);
  const lastIndex = installments.length - 1;
  const scheduleInGrosz = installments.map((installment, index) => ({
    ...installment,
    amount: index === lastIndex ? totalGrosz - monthlyGrosz * lastIndex : monthlyGrosz,
  }));
  const paidGrosz = scheduleInGrosz.reduce((sum, { amount, paid }) => paid ? sum + amount : sum, 0);
  const schedule = scheduleInGrosz.map((installment) => ({ ...installment, amount: installment.amount / 100 }));

  return {
    installments: schedule,
    monthlyInstallment: monthlyGrosz / 100,
    total: commission,
    paid: paidGrosz / 100,
    remaining: (totalGrosz - paidGrosz) / 100,
    next: schedule[next.number - 1],
  };
}

export function HomeRentalZone({ locale = "pl", commission }: { locale?: keyof typeof copy; commission?: number } = {}) {
  const text = copy[locale];
  const data = locale === "pl" ? homeRentalDemoData : demoOwnerData;
  const settlementOverride = commission !== undefined ? createDemoSettlement(commission, data.settlement) : undefined;
  const inlinePointerOnNarrowScreens = locale === "ru";
  return (
    <section
      id="strefa-najmu"
      aria-labelledby="strefa-najmu-title"
      className={`scroll-mt-24 ${homeStyles.section} ${homeStyles.ownerSection}`}
    >
      <Container className="grid items-center gap-7 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-9 lg:gap-16">
        <div className="min-w-0">
          <p className={homeStyles.eyebrow}>{text.eyebrow}</p>
          <h2 id="strefa-najmu-title" className={`mt-3 max-w-lg ${homeStyles.sectionHeading}`}>
            {text.heading}
          </h2>
          <p className={`mt-4 max-w-md ${homeStyles.sectionCopy}`}>
            {text.description}
          </p>
          <ul className="mt-5 grid gap-3">
            {text.features.map((feature) => (
              <li key={feature} className={`flex items-start gap-3 ${homeStyles.sectionCopy}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
                  strokeLinejoin="round" aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-amber-300">
                  <path d="m5 12 4 4L19 6" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-200/75">
            {text.terms}
          </p>
          <Button href="/pl/oferta/01U-1126" className="mt-5 gap-2 text-center">
            {text.cta} <span aria-hidden="true">→</span>
          </Button>
        </div>

        <div id="podglad-strefy-najmu" className="w-full min-w-0 scroll-mt-20">
          <h3 className={`flex items-center justify-center gap-2 text-center font-serif text-2xl text-white${inlinePointerOnNarrowScreens ? " max-lg:block" : ""}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
              strokeLinejoin="round" aria-hidden="true" className={`size-5 shrink-0 text-amber-300${inlinePointerOnNarrowScreens ? " max-lg:mr-2 max-lg:inline-block max-lg:align-middle" : ""}`}>
              <path d="M5 3v15l4-4 3 6 3-1.5-3-6h6L5 3Z" />
            </svg>
            {text.widgetHeading}
          </h3>
          <p className={`mb-4 mt-1 text-sm ${homeStyles.sectionCopy} text-center`}>
            {text.widgetInstruction}
          </p>
          <HomeRentalTablet>
            <div className={demoStyles.widget} data-compact={locale === "pl" || undefined}>
              <header>
                <div className={demoStyles.widgetTitle}>
                  <p className="font-serif text-xl sm:text-2xl">{text.demoTitle}</p>
                  {"openDemo" in text && (
                    <a className={demoStyles.demoBadge} href={`/${locale}/strefa-najmu/demo`} aria-label={text.openDemo}>DEMO</a>
                  )}
                </div>
                {"demoNote" in text && <p className={demoStyles.demoNote}>{text.demoNote}</p>}
              </header>
              <DemoRentalStatus locale={locale} rental={data.rental} />
              <div className={demoStyles.widgetSections}>
                {locale === "pl" ? (
                  <HomeRentalDemo settlementOverride={settlementOverride} />
                ) : (
                  <DemoOwnerSections compact locale={locale} settlementOverride={settlementOverride} />
                )}
              </div>
            </div>
          </HomeRentalTablet>
        </div>
      </Container>
    </section>
  );
}
