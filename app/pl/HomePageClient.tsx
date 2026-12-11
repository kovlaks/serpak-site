import { Container } from "../../components/layout/Container";
import { SiteFooterPl } from "../../components/layout/SiteFooterPl";
import { SiteHeaderPl } from "../../components/layout/SiteHeaderPl";
import { englishHomeFaq } from "../en/home-copy";
import { russianHomeFaq } from "../ru/home-copy";
import { FaqAccordion } from "./landlord/FaqAccordion";
import HomeBenefitsMarquee from "./HomeBenefitsMarquee";
import HomeHero from "./HomeHero";
import HomeInquiry from "./HomeInquiry";
import HomeRentalProcess from "./HomeRentalProcess";
import { HomeRentalZone } from "./HomeRentalZone";
import { HomeCommissionSections } from "./HomeSplitCalculator";
import { HomeTenantDiscount } from "./HomeTenantDiscount";
import PropertyLookup from "./PropertyLookup";
import detailStyles from "./home-inquiry-faq.module.css";
import styles from "./home.module.css";

const additionalServices = [
  {
    path: "spacer-3d",
    pl: {
      title: "Wirtualny spacer 3D",
      description: "Interaktywna prezentacja mieszkania lub domu.",
      price: "Od 500 zł brutto",
    },
    ru: {
      title: "Виртуальный тур 3D",
      description: "Интерактивная презентация квартиры или дома.",
      price: "От 500 zł с НДС",
    },
    en: {
      title: "3D Virtual Tour",
      description: "An interactive presentation of an apartment or house.",
      price: "From 500 zł including VAT",
    },
  },
  {
    path: "asystent-najmu",
    pl: {
      title: "Asystent Najmu",
      description: "Dodatkowe wsparcie właściciela podczas trwania najmu.",
      price: "5% miesięcznie",
      note: "Abonament od bazowego czynszu najmu, brutto.",
    },
    ru: {
      title: "Сопровождение аренды",
      description: "Дополнительная поддержка собственника на протяжении срока аренды.",
      price: "5% ежемесячно",
      note: "Абонентская плата рассчитывается от базовой арендной платы. Цена с НДС.",
    },
    en: {
      title: "Rental Assistance",
      description: "Additional support for property owners throughout the tenancy.",
      price: "5% per month",
      note: "Subscription based on the monthly base rent, including VAT.",
    },
  },
];

// Service answers come from the approved Polish Najem Split and owner pages.
const faqItems = [
  {
    question: "Czy Najem Split kosztuje więcej niż Najem Solo?",
    answer: ["Nie. Zakres usługi i całkowita wysokość prowizji są takie same. Najem Split umożliwia rozłożenie płatności na 12 miesięcznych rat bez odsetek."],
  },
  {
    question: "Co obejmuje prowizja?",
    answer: ["W tej kwocie mieści się organizacja procesu wynajmu mieszkania: ocena, przygotowanie oferty, publikacja ogłoszenia, komunikacja z kandydatami, prezentacje, wybór najemcy, pomoc przy weryfikacji, umowie i przekazaniu mieszkania."],
  },
  {
    question: "Co się stanie, jeśli najemca wyprowadzi się wcześniej?",
    answer: ["Wcześniejsze zakończenie najmu nie anuluje poprzedniej prowizji ani nie wstrzymuje harmonogramu. Rabat na kolejną prowizję obliczamy na dzień faktycznego przekazania mieszkania nowemu najemcy. Czas poszukiwania nowego najemcy wlicza się do okresu rozliczeniowego."],
  },
  {
    question: "Na czym polega rabat przy ponownym najmie?",
    answer: ["System rabatowy jest dostępny w obu modelach. Wysokość rabatu zależy od przyszłych części wcześniejszych rozliczeń na dzień faktycznego przekazania mieszkania nowemu najemcy oraz warunków umowy pośrednictwa."],
  },
  {
    question: "Czy pobieracie prowizję od najemcy?",
    answer: ["W modelu pośrednictwa dla właściciela nie pobieramy prowizji od najemcy."],
  },
  {
    question: "Czy współpraca odbywa się na wyłączność?",
    answer: ["Tak. Początkowy okres wyłączności wynosi 30 dni kalendarzowych. Następnie umowa przedłuża się na czas nieoznaczony i może zostać wypowiedziana bez okresu wypowiedzenia."],
  },
  {
    question: "Czy mogę wcześniej spłacić raty?",
    answer: ["Tak. Wcześniejsza spłata nie zmienia zasad umowy, a opłacone z góry raty mogą nadal zostać uwzględnione przy obliczaniu rabatu."],
  },
  {
    question: "Co zobaczę w Strefie Najmu?",
    answer: ["Aktualizacje dotyczące przebiegu najmu, harmonogram Twoich rat, płatności najemcy oraz dokumenty. Możesz też zgłosić zapotrzebowanie na dodatkowe usługi bezpośrednio z panelu."],
  },
  {
    question: "Czy Strefa Najmu jest płatna?",
    answer: ["Nie. Strefa Najmu jest bezpłatna dla właścicieli, którzy wynajęli mieszkanie przez nas. Płatne są dodatkowe usługi, z których zdecydujesz się skorzystać."],
  },
];

const copy = {
  pl: {
    pageId: "polish-home",
    services: "Dodatkowe możliwości",
    servicesIntro: "Strefa Najmu obejmuje bezpłatny dostęp do informacji o najmie, dokumentów i rozliczeń. Asystent Najmu (5% miesięcznie) i sprzątanie to dodatkowe usługi płatne.",
    faqTitle: "Najczęściej zadawane pytania",
    faq: faqItems,
    contactTitle: "Masz mieszkanie do wynajęcia?",
    contactIntro: "Zostaw numer telefonu. Oddzwonimy i omówimy możliwości współpracy.",
  },
  ru: {
    pageId: "russian-home",
    services: "Дополнительные возможности",
    servicesIntro: "Личный кабинет предоставляет бесплатный доступ к информации об аренде, документам и расчётам. Сопровождение аренды (5% ежемесячно) и уборка являются дополнительными платными услугами.",
    faqTitle: "Часто задаваемые вопросы",
    faq: russianHomeFaq,
    contactTitle: "Хотите сдать квартиру?",
    contactIntro: "Оставьте номер телефона. Мы перезвоним вам и обсудим условия сотрудничества.",
  },
  en: {
    pageId: "english-home",
    services: "Additional Services",
    servicesIntro: "The Rental Portal provides free access to rental information, documents and payments. Rental Assistance (5% per month) and cleaning are additional paid services.",
    faqTitle: "Frequently Asked Questions",
    faq: englishHomeFaq,
    contactTitle: "Have a Property to Let?",
    contactIntro: "Leave your phone number. We will call you back to discuss how we can work together.",
  },
};

const headingClass = styles.sectionHeading;
const serviceHeadingClass = "font-serif text-3xl text-white sm:text-4xl";
const sectionClass = `scroll-mt-20 ${styles.section}`;
const ownerSectionClass = `${sectionClass} ${styles.ownerSection}`;

export default function HomePageClient({ locale = "pl" }: { locale?: keyof typeof copy }) {
  const text = copy[locale];

  return (
    <div id={text.pageId} className={styles.home}>
      <SiteHeaderPl homepage locale={locale} />

      <main>
        <HomeHero locale={locale} />
        <HomeCommissionSections locale={locale}>
          <HomeBenefitsMarquee locale={locale} />
        </HomeCommissionSections>
        {locale !== "pl" && <HomeTenantDiscount locale={locale} />}
        <HomeRentalZone locale={locale} />

        <HomeRentalProcess locale={locale} />

        <section id="uslugi-dodatkowe" aria-labelledby="additional-services-title" className={ownerSectionClass}>
          <Container>
            <h2 id="additional-services-title" className={serviceHeadingClass}>{text.services}</h2>
            <p className={`mt-3 max-w-3xl ${styles.sectionCopy}`}>
              {text.servicesIntro}
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4">
              {additionalServices.map(({ path, [locale]: { title, description, price, note } }) => (
                <li key={title} className="min-w-0">
                  <a href={`/${locale}/${path}`} className={`flex h-full flex-col p-5 ${styles.panel} ${styles.serviceCard}`}>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className={`font-serif text-xl text-white underline decoration-amber-200/50 underline-offset-4 sm:text-2xl ${styles.serviceTitle}`}>{title}</h3>
                      <span aria-hidden="true" className="text-amber-300">→</span>
                    </div>
                    <p className={`mb-4 mt-2 ${styles.sectionCopy}`}>{description}</p>
                    <p className="mt-auto font-semibold text-amber-300">{price}</p>
                    {note && <p className="mt-1 text-sm text-neutral-200/80">{note}</p>}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section id="faq" aria-labelledby="faq-title" className={`${ownerSectionClass} ${styles.lightSection}`}>
          <Container>
            <div className="mx-auto max-w-4xl">
              <h2 id="faq-title" className={`mb-5 ${headingClass}`}>{text.faqTitle}</h2>
              <div className={detailStyles.faq}>
                <FaqAccordion items={text.faq} />
              </div>
            </div>
          </Container>
        </section>

        <section id="contact" aria-labelledby="contact-title" className={`${sectionClass} ${styles.contact}`}>
          <Container>
            <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-10">
              <div>
                <h2 id="contact-title" className={headingClass}>{text.contactTitle}</h2>
                <p className={`mt-4 max-w-md ${styles.sectionCopy}`}>
                  {text.contactIntro}
                </p>
              </div>

              <div className="min-w-0">
                <HomeInquiry locale={locale} />
              </div>
            </div>
          </Container>
        </section>
        <PropertyLookup locale={locale} />
      </main>

      <SiteFooterPl homepage locale={locale} />
    </div>
  );
}
