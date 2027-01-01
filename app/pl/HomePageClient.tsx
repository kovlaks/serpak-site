import { Container } from "../../components/layout/Container";
import { SiteFooterPl } from "../../components/layout/SiteFooterPl";
import { SiteHeaderPl } from "../../components/layout/SiteHeaderPl";
import { englishHomeFaq } from "../en/home-copy";
import { russianHomeFaq } from "../ru/home-copy";
import ChristmasGiftRibbon from "./ChristmasGiftRibbon";
import { FaqAccordion } from "./landlord/FaqAccordion";
import HomeBenefitsMarquee from "./HomeBenefitsMarquee";
import HomeHero from "./HomeHero";
import HomepageStructuredData from "./HomepageStructuredData";
import HomeInquiry from "./HomeInquiry";
import HomeRentalProcess from "./HomeRentalProcess";
import HomePricingStrip from "./HomePricingStrip";
import { HomeCommissionSections } from "./HomeSplitCalculator";
import PropertyLookup from "./PropertyLookup";
import detailStyles from "./home-inquiry-faq.module.css";
import styles from "./home.module.css";
import { APARTMENT_PRICE, HOUSE_PRICE, formatPrice } from "./swiadectwo-energetyczne/epc-pricing";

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
    path: "swiadectwo-energetyczne",
    pl: {
      title: "Świadectwo charakterystyki energetycznej",
      description: "Do sprzedaży i wynajmu nieruchomości. Zdalna obsługa w całej Polsce.",
      price: `Mieszkanie: ${formatPrice(APARTMENT_PRICE, "pl")} z VAT\nDom jednorodzinny: ${formatPrice(HOUSE_PRICE, "pl")} z VAT`,
      note: "Standardowo do 24 godzin po otrzymaniu kompletu wymaganych danych, dokumentów i zaliczki.",
    },
    ru: {
      title: "Сертификат энергоэффективности",
      description: "Для продажи и аренды недвижимости. Дистанционное оформление по всей Польше.",
      price: `Квартира: ${formatPrice(APARTMENT_PRICE, "ru")} с НДС\nЧастный дом: ${formatPrice(HOUSE_PRICE, "ru")} с НДС`,
      note: "Стандартный срок оформления до 24 часов после получения всех необходимых данных, документов и предоплаты.",
    },
    en: {
      title: "Energy Performance Certificate",
      description: "For property sales and rentals. Remote service throughout Poland.",
      price: `Flat: ${formatPrice(APARTMENT_PRICE, "en")} including VAT\nSingle-family house: ${formatPrice(HOUSE_PRICE, "en")} including VAT`,
      note: "Standard preparation within 24 hours of receiving the required information, documents and advance payment.",
    },
  },
  {
    path: "asystent-najmu",
    pl: {
      title: "Asystent Najmu",
      description: "Kontakt z najemcą, monitorowanie płatności, koordynacja drobnych napraw i przypomnienia dotyczące umowy.",
      price: "5% miesięcznie",
      note: "Abonament obliczany od bazowego czynszu najmu. VAT w cenie.",
    },
    ru: {
      title: "Сопровождение аренды",
      description: "Связь с арендатором, контроль платежей, координация мелкого ремонта и напоминания по договору.",
      price: "5% ежемесячно",
      note: "Абонентская плата рассчитывается от базовой арендной платы. Цена с НДС.",
    },
    en: {
      title: "Rental Assistance",
      description: "Tenant communication, payment monitoring, coordination of minor repairs and rental agreement reminders.",
      price: "5% per month",
      note: "Subscription based on the monthly base rent. VAT included.",
    },
  },
];

const faqItems = [
  {
    question: "Ile kosztuje pośrednictwo w wynajęciu mojego mieszkania?",
    answer: ["Standardowa prowizja wynosi 100% jednomiesięcznego bazowego czynszu najmu. Opłaty administracyjne, media i inne dodatkowe koszty nie są uwzględniane w obliczeniach. VAT jest wliczony w cenę prowizji; nie doliczamy go do tej kwoty. Prowizję płaci właściciel, a najemca płaci 0 zł prowizji agencyjnej."],
  },
  {
    question: "Czy Najem Split kosztuje więcej niż Najem Solo?",
    answer: ["Nie. Zakres usług i całkowita wysokość prowizji są takie same. Najem Solo przewiduje jednorazową płatność, a Najem Split pozwala rozłożyć prowizję na 12 miesięcznych rat bez odsetek za wybór tego modelu. Przykład: przy bazowym czynszu najmu 4 800 zł prowizja z VAT wynosi 4 800 zł jednorazowo w Solo albo 12 rat po 400 zł w Split. To ta sama prowizja, nie abonament Asystenta Najmu."],
  },
  {
    question: "Co obejmuje prowizja?",
    answer: ["W cenie zawarte są: ocena stawki najmu, rekomendacje dotyczące przygotowania mieszkania, zdjęcia i wideo, rzut 2D, przygotowanie i promocja ogłoszenia, prezentacje, wstępna selekcja kandydatów, pomoc w weryfikacji najemcy, indywidualne przygotowanie umowy, przekazanie mieszkania z protokołem zdawczo-odbiorczym oraz 14 dni wsparcia po przekazaniu."],
  },
  {
    question: "Kiedy należy zapłacić prowizję?",
    answer: ["Obowiązek zapłaty prowizji powstaje po zawarciu umowy najmu na uzgodnionych warunkach i faktycznym przekazaniu mieszkania najemcy. Przy pierwszej współpracy w modelu Najem Solo prowizję należy zapłacić w ciągu 7 dni od przekazania mieszkania. W modelu Najem Split w tym samym terminie płatna jest pierwsza rata, a kolejne zgodnie z uzgodnionym miesięcznym harmonogramem. Jeżeli nie zostaną spełnione oba warunki skutecznego wynajmu, prowizja nie jest należna; indywidualnie uzgodnione koszty dodatkowe rozliczamy zgodnie z ustaleniami. Przy ponownym pośrednictwie obowiązują uzgodnione warunki rozliczenia."],
  },
  {
    question: "Jak weryfikujecie najemców?",
    answer: ["Zbieramy podstawowe informacje o kandydatach, pomagamy sprawdzić dokumenty i ocenić zdolność do regulowania płatności. W razie potrzeby organizujemy dodatkową weryfikację przez simpl.rent lub inne dostępne narzędzia; koszty uzgadniamy wcześniej. Weryfikacja pomaga ocenić ryzyko, ale nie gwarantuje przyszłych płatności. Ostateczną decyzję podejmuje właściciel."],
  },
  {
    question: "Co się stanie, jeśli najemca wyprowadzi się wcześniej?",
    answer: ["Wcześniejsze zakończenie najmu nie anuluje poprzedniej prowizji ani nie wstrzymuje harmonogramu płatności. Przy ponownym wynajęciu mieszkania za pośrednictwem naszej agencji można uzyskać rabat na nową prowizję zgodnie z warunkami umowy."],
  },
  {
    question: "Na czym polega rabat przy ponownym wynajęciu mieszkania?",
    answer: ["Rabat jest możliwy w obu modelach przy ponownym wynajęciu tego samego mieszkania na podstawie odrębnej umowy. Sumujemy przyszłe części mających zastosowanie pierwotnych harmonogramów rozliczeń, także te opłacone wcześniej, których pierwotny termin jeszcze nie nadszedł w dniu faktycznego przekazania mieszkania nowemu najemcy. Czas poszukiwania nowego najemcy wlicza się do rozliczenia. W Solo 12 umownych części służy wyłącznie do obliczenia rabatu, nie są to raty do zapłaty. Rabat może wynieść do 100% nowej prowizji, jeśli spełniono warunki umowy i nie ma zaległych zobowiązań wobec agencji."],
  },
  {
    question: "Czy pobieracie prowizję od najemcy?",
    answer: ["Nie. W ramach usługi pośrednictwa dla właściciela prowizję płaci wyłącznie właściciel. Najemca nie płaci prowizji agencji."],
  },
  {
    question: "Czy współpraca odbywa się na wyłączność?",
    answer: ["Tak. Początkowy okres współpracy na wyłączność wynosi 30 dni kalendarzowych. Następnie umowa automatycznie przedłuża się na czas nieoznaczony na tych samych warunkach, jeżeli nie została wcześniej rozwiązana. Każda ze stron może rozwiązać umowę w dowolnym momencie, również w ciągu pierwszych 30 dni, bez okresu wypowiedzenia. Przed samodzielnym ogłoszeniem lub rozpoczęciem współpracy z inną agencją należy zakończyć wyłączność. Wcześniej powstałe zobowiązania pozostają w mocy; umowa przewiduje także 60-dniowy okres dotyczący kandydatów obsługiwanych wcześniej przez agencję, na warunkach określonych w umowie."],
  },
  {
    question: "Czy mogę wcześniej spłacić pozostałe raty?",
    answer: ["Tak. Wcześniejsza spłata nie zmienia pierwotnego harmonogramu stosowanego do obliczania rabatu. Raty opłacone z wyprzedzeniem, których pierwotny termin płatności jeszcze nie nadszedł w dniu przekazania mieszkania nowemu najemcy, są uwzględniane w obliczaniu rabatu. W przypadku wcześniejszej wyprowadzki najemcy wcześniej opłacona prowizja nie jest zwracana. Rabat obniża koszt nowej usługi."],
  },
  {
    question: "Które usługi są płatne osobno?",
    answer: ["Asystent Najmu to opcjonalna usługa z miesięcznym abonamentem w wysokości 5% miesięcznego bazowego czynszu najmu. Cena abonamentu zawiera VAT. Wirtualny spacer 3D, świadectwo charakterystyki energetycznej i sprzątanie są płatne osobno. Standardowy rzut 2D i indywidualna umowa najmu w uzgodnionym zakresie są już w cenie pośrednictwa. Koszty dodatkowych weryfikacji najemców, usług notarialnych i innych usług zewnętrznych uzgadniamy z wyprzedzeniem."],
  },
  {
    question: "Czy mogę wynająć mieszkanie, przebywając za granicą?",
    answer: ["Tak, jeżeli mieszkanie znajduje się w Warszawie. Formę zdalnej współpracy, dostęp do mieszkania, przekazanie kluczy i niezbędne formalności uzgadniamy indywidualnie."],
  },
  {
    question: "Jakie informacje znajdę w Strefie Najmu?",
    answer: ["Aktualne informacje o przebiegu najmu, harmonogram płatności prowizji, płatności najemcy oraz dokumenty. Możesz również zgłosić zapotrzebowanie na dodatkowe usługi bezpośrednio w Strefie Najmu."],
  },
  {
    question: "Czy Strefa Najmu jest płatna?",
    answer: ["Nie. Strefa Najmu jest bezpłatna dla właścicieli, którzy wynajęli mieszkanie przez naszą agencję. Płatne są tylko dodatkowe usługi, z których zdecydujesz się skorzystać."],
  },
];

const copy = {
  pl: {
    pageId: "polish-home",
    services: "Dodatkowe możliwości",
    servicesIntro: "Dostęp do Strefy Najmu i 14 dni wsparcia po przekazaniu mieszkania są wliczone w cenę pośrednictwa. Asystent Najmu, spacer 3D, świadectwo charakterystyki energetycznej i sprzątanie są usługami dodatkowymi, płatnymi osobno.",
    faqTitle: "Najczęściej zadawane pytania",
    faq: faqItems,
    contactTitle: "Masz mieszkanie do wynajęcia?",
    contactIntro: "Zostaw numer telefonu. Oddzwonimy i omówimy możliwości współpracy.",
    contactLanguages: "Obsługujemy klientów w języku polskim, rosyjskim, ukraińskim i angielskim.",
  },
  ru: {
    pageId: "russian-home",
    services: "Дополнительные возможности",
    servicesIntro: "Личный кабинет и 14 дней поддержки после передачи квартиры входят в стоимость услуги. Дополнительное сопровождение аренды, 3D-тур, сертификат энергоэффективности и уборка оплачиваются отдельно.",
    faqTitle: "Часто задаваемые вопросы",
    faq: russianHomeFaq,
    contactTitle: "Хотите сдать квартиру?",
    contactIntro: "Оставьте номер телефона. Мы перезвоним вам и обсудим условия сотрудничества.",
    contactLanguages: "Общаемся на польском, русском, украинском и английском языках.",
  },
  en: {
    pageId: "english-home",
    services: "Additional Services",
    servicesIntro: "Access to the Rental Portal and 14 days of support after handover are included in the brokerage fee. Rental Assistance, 3D virtual tours, Energy Performance Certificates and cleaning are optional paid services.",
    faqTitle: "Frequently Asked Questions",
    faq: englishHomeFaq,
    contactTitle: "Have a Property to Let?",
    contactIntro: "Leave your phone number. We will call you back to discuss how we can work together.",
    contactLanguages: "We speak Polish, Russian, Ukrainian and English.",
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
      <HomepageStructuredData locale={locale} />
      <SiteHeaderPl homepage locale={locale} />
      <ChristmasGiftRibbon locale={locale} />

      <main>
        <HomeHero locale={locale} />
        <HomeCommissionSections locale={locale}>
          <HomeBenefitsMarquee locale={locale} />
        </HomeCommissionSections>

        <HomeRentalProcess locale={locale} />
        <HomePricingStrip locale={locale} />

        <section id="uslugi-dodatkowe" aria-labelledby="additional-services-title" className={ownerSectionClass}>
          <Container>
            <h2 id="additional-services-title" className={serviceHeadingClass}>{text.services}</h2>
            <p className={`mt-3 max-w-3xl ${styles.sectionCopy}`}>
              {text.servicesIntro}
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {additionalServices.map(({ path, [locale]: { title, description, price, note } }) => (
                <li key={title} className="min-w-0 sm:last:col-span-2 lg:last:col-span-1">
                  <a href={`/${locale}/${path}`} className={`flex h-full flex-col p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 ${styles.panel} ${styles.serviceCard}`}>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className={`font-serif text-xl text-white underline decoration-amber-200/50 underline-offset-4 sm:text-2xl ${styles.serviceTitle}`}>{title}</h3>
                      <span aria-hidden="true" className="text-amber-300">→</span>
                    </div>
                    <p className={`mb-4 mt-2 ${styles.sectionCopy}`}>{description}</p>
                    <p className="mt-auto whitespace-pre-line font-semibold text-amber-300">{price}</p>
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
                <p className="mt-2 max-w-md text-sm text-neutral-300">{text.contactLanguages}</p>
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
