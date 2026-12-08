import { Button } from "../../components/layout/Button";
import { Container } from "../../components/layout/Container";
import { SiteFooterPl } from "../../components/layout/SiteFooterPl";
import { SiteHeaderPl } from "../../components/layout/SiteHeaderPl";
import { FaqAccordion } from "./landlord/FaqAccordion";
import HomeInquiry from "./HomeInquiry";
import { HomeMobileBar } from "./HomeMobileBar";
import { HomeRentalZone } from "./HomeRentalZone";
import HomeSplitCalculator from "./HomeSplitCalculator";
import PropertyLookup from "./PropertyLookup";
import detailStyles from "./home-inquiry-faq.module.css";
import styles from "./home.module.css";

const advantages = [
  {
    accent: "12 rat",
    title: "Bez odsetek",
    description: "Rozłóż prowizję na 12 miesięcznych płatności bez dodatkowych odsetek.",
  },
  {
    accent: "Do 100%",
    title: "Rabatu przy ponownym najmie",
    description: "Pozostała część wcześniejszej prowizji może obniżyć koszt znalezienia kolejnego najemcy. Zgodnie z warunkami umowy.",
  },
  {
    accent: "0 zł",
    title: "Prowizji dla najemcy",
    description: "Prowizję pokrywa wyłącznie właściciel, dzięki czemu Twoja oferta jest atrakcyjniejsza.",
  },
  {
    accent: "14 dni",
    title: "Dodatkowego wsparcia",
    description: "Pomoc w pilnych sprawach po przekazaniu mieszkania najemcy.",
  },
];

const additionalServices = [
  {
    title: "Wirtualny spacer 3D",
    description: "Interaktywna prezentacja mieszkania lub domu.",
    price: "Od 500 zł brutto",
    href: "/pl/spacer-3d",
  },
  {
    title: "Asystent Najmu",
    description: "Dodatkowe wsparcie właściciela podczas trwania najmu.",
    price: "5% miesięcznie",
    note: "Abonament od bazowego czynszu najmu, brutto.",
    href: "/pl/asystent-najmu",
  },
];

const processSteps = ["Zgłoszenie", "Szukamy najemcy", "Umowa", "Przekazanie kluczy", "Strefa Najmu"];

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

const benefits = [
  { title: "0 zł prowizji dla najemcy", note: "W modelu pośrednictwa dla właściciela.", href: "/pl/landlord#pricing" },
  { title: "Do 100% rabatu przy ponownym najmie", note: "Zgodnie z warunkami umowy.", href: "/pl/najem-split" },
  { title: "14 dni wsparcia", href: "/pl/najem-split" },
];

const headingClass = styles.sectionHeading;
const serviceHeadingClass = "font-serif text-3xl text-white sm:text-4xl";
const sectionClass = `scroll-mt-20 ${styles.section}`;
const ownerSectionClass = `${sectionClass} ${styles.ownerSection}`;

export default function HomePageClient() {
  return (
    <div id="polish-home" className={styles.home}>
      <SiteHeaderPl homepage />

      <main className={styles.main}>
        <PropertyLookup />
        <section id="najem-split" aria-labelledby="split-title" className={styles.hero}>
          <img
            src="/hero.webp"
            alt="Panorama Warszawy"
            fetchPriority="high"
            width={1920}
            height={1258}
            className={styles.heroPhoto}
          />

          <Container>
            <div className="grid items-start gap-y-5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:grid-rows-[auto_auto_1fr] md:gap-x-8 lg:gap-x-14 xl:gap-x-20">
              <div className="md:col-start-1 md:row-start-1">
                <p className={styles.eyebrow}>NAJEM SPLIT</p>
                <h1 id="split-title" className={styles.heroTitle}>
                  <span className="block">Wynajmij mieszkanie.</span>{" "}
                  <span className="block">Prowizję rozłóż na 12 rat.</span>
                </h1>
              </div>

              <p className={`max-w-lg text-lg md:col-start-1 md:row-start-2 ${styles.sectionCopy}`}>
                Kompleksowe pośrednictwo w wynajmie mieszkania. Płacisz w 12 ratach bez odsetek, a dokumenty i rozliczenia masz w Strefie Najmu.
              </p>

              <div className="min-w-0 md:col-start-2 md:row-span-3 md:row-start-1 md:self-center">
                <HomeSplitCalculator />
              </div>

              <div className="flex flex-col items-center gap-3 min-[450px]:flex-row min-[450px]:flex-wrap min-[450px]:gap-x-5 md:col-start-1 md:row-start-3">
                <a href="#contact" className={`${styles.primaryButton} ${styles.heroInquiryButton}`}>Zgłoś mieszkanie</a>
                <Button href="/pl/najem-split" className="gap-2 text-center">Poznaj Najem Split <span aria-hidden="true">→</span></Button>
              </div>
            </div>
          </Container>

          <div className={styles.benefits}>
            <Container>
              <ul className="grid py-1 sm:grid-cols-3 sm:gap-x-4 sm:py-3">
                {benefits.map(({ title, note, href }) => (
                  <li key={title} className={styles.benefit}>
                    <a href={href} className="flex min-h-11 items-start gap-2 py-2.5 text-sm font-semibold">
                      <span aria-hidden="true" className={styles.benefitMark}>✓</span>
                      <span>{title}{note && <span className={styles.benefitNote}>{note}</span>}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Container>
          </div>
        </section>

        <section id="services" aria-labelledby="co-nas-wyroznia" className={ownerSectionClass}>
          <Container>
            <div id="dla-wlascicieli" className="scroll-mt-20">
              <h2 id="co-nas-wyroznia" className={`scroll-mt-20 ${serviceHeadingClass}`}>Dlaczego warto wynająć mieszkanie z nami?</h2>
            </div>
            <ul className="mt-5 grid gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
              {advantages.map(({ title, accent, description }) => (
                <li key={title} className={`min-w-0 bg-[#0A2530] p-4 sm:p-5 ${styles.panel}`}>
                  <h3 className="font-semibold leading-snug">
                    <span className={`mb-2 block ${styles.advantageValue}`}>{accent}</span>{" "}
                    {title}
                  </h3>
                  <p className={`mt-2 ${styles.sectionCopy}`}>{description}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <HomeRentalZone />

        <section id="jak-to-dziala" aria-labelledby="process-title" className={ownerSectionClass}>
          <Container>
            <h2 id="process-title" className={headingClass}>Jak to działa?</h2>
            <ol role="list" className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
              {processSteps.map((step, index) => (
                <li key={step} className={`flex min-w-0 flex-col items-start gap-2 bg-[#0A2530] p-4 sm:p-5 ${styles.panel}`}>
                  <span aria-hidden="true" className={`tabular-nums ${styles.stepNumber}`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-semibold leading-snug">{step}</h3>
                </li>
              ))}
            </ol>
            <p className={`mt-5 ${styles.sectionCopy}`}>Raty i cały najem pod kontrolą.</p>
            <a href="/pl/landlord#process" className={styles.textLink}>
              Zobacz pełny zakres współpracy <span aria-hidden="true">→</span>
            </a>
          </Container>
        </section>

        <div className={`pb-10 sm:pb-14 ${styles.ownerSection}`}>
          <Container>
            <a href="/pl/najem-solo" className={`flex items-center justify-between gap-3 px-5 py-3 text-sm ${styles.panel} ${styles.solo}`}>
              <span>Wolisz zapłacić jednorazowo? <strong className="font-semibold">Poznaj Najem Solo</strong></span>
              <span aria-hidden="true" className="text-amber-300">→</span>
            </a>
          </Container>
        </div>

        <section id="uslugi-dodatkowe" aria-labelledby="additional-services-title" className={ownerSectionClass}>
          <Container>
            <h2 id="additional-services-title" className={serviceHeadingClass}>Dodatkowe możliwości</h2>
            <p className={`mt-3 max-w-3xl ${styles.sectionCopy}`}>
              Strefa Najmu obejmuje bezpłatny dostęp do informacji o najmie, dokumentów i rozliczeń. Asystent Najmu (5% miesięcznie) i sprzątanie to dodatkowe usługi płatne.
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4">
              {additionalServices.map(({ title, description, price, note, href }) => (
                <li key={title} className="min-w-0">
                  <a href={href} className={`flex h-full flex-col p-5 ${styles.panel} ${styles.serviceCard}`}>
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

        <section id="faq" aria-labelledby="faq-title" className={ownerSectionClass}>
          <Container>
            <div className="mx-auto max-w-4xl">
              <h2 id="faq-title" className={`mb-5 ${headingClass}`}>Najczęściej zadawane pytania</h2>
              <div className={detailStyles.faq}>
                <FaqAccordion items={faqItems} />
              </div>
            </div>
          </Container>
        </section>

        <section id="contact" aria-labelledby="contact-title" className={`${sectionClass} ${styles.contact}`}>
          <Container>
            <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-10">
              <div>
                <h2 id="contact-title" className={headingClass}>Masz mieszkanie do wynajęcia?</h2>
                <p className={`mt-4 max-w-md ${styles.sectionCopy}`}>
                  Zostaw numer telefonu. Oddzwonimy i omówimy możliwości współpracy.
                </p>
              </div>

              <div className="min-w-0">
                <HomeInquiry />
              </div>
            </div>
          </Container>
        </section>
      </main>

      <SiteFooterPl homepage />
      <HomeMobileBar />
    </div>
  );
}
