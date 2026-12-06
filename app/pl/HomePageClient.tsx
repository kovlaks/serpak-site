import { Container } from "../../components/layout/Container";
import { SiteFooterPl } from "../../components/layout/SiteFooterPl";
import { SiteHeaderPl } from "../../components/layout/SiteHeaderPl";
import { FaqAccordion } from "./landlord/FaqAccordion";
import { homeContactLinks, PhoneIcon, TelegramIcon, WhatsAppIcon } from "./home-contact-links";
import HomeInquiry from "./HomeInquiry";
import { HomeMobileBar } from "./HomeMobileBar";
import { HomeRentalZone } from "./HomeRentalZone";
import HomeSplitCalculator from "./HomeSplitCalculator";
import PropertyLookup from "./PropertyLookup";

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

const messengerOptions = [
  { label: "Napisz na WhatsApp", href: homeContactLinks.whatsapp.href, Icon: WhatsAppIcon },
  { label: "Napisz na Telegramie", href: homeContactLinks.telegram.href, Icon: TelegramIcon },
];

const eyebrowClass = "text-sm font-semibold tracking-[0.14em] text-amber-300";
const headingClass = "font-serif text-3xl leading-tight text-white sm:text-4xl";
const panelClass = "rounded-2xl ring-1 ring-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.16)]";
const bodyClass = "leading-relaxed text-neutral-200/90";
const focusClass = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300";
const primaryCtaClass = `inline-flex items-center justify-center rounded-2xl bg-amber-400 px-5 py-3.5 text-center text-sm font-semibold tracking-wide text-[#0C2D3A] shadow-md transition hover:bg-amber-300 ${focusClass}`;
const textLinkClass = `inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-amber-200 underline decoration-amber-200/50 underline-offset-4 hover:text-white ${focusClass}`;
const sectionSpacing = "py-10 sm:py-14";

export default function HomePageClient() {
  return (
    <div id="polish-home" className="min-h-screen bg-[#0C2D3A] text-neutral-100">
      <SiteHeaderPl homepage />

      <main>
        <section id="najem-split" aria-labelledby="split-title" className="relative isolate">
          <div className="absolute inset-x-0 top-0 -z-10 h-56 md:inset-0 md:h-auto">
            <img
              src="/hero.webp"
              alt="Panorama Warszawy"
              fetchPriority="high"
              width={1920}
              height={1258}
              className="h-full w-full object-cover object-[center_53%]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0C2D3A]/50 via-transparent to-[#0C2D3A] md:from-[#0C2D3A]/35 md:via-[#0C2D3A]/20" />
            <div className="absolute inset-0 hidden bg-gradient-to-r from-[#0A2530]/95 via-[#0A2530]/75 to-[#0A2530]/25 md:block" />
          </div>

          <Container className="pt-44 md:pt-28 lg:pt-32">
            <div className="grid items-start gap-y-5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:grid-rows-[1fr_auto_1fr] md:gap-x-8 lg:gap-x-14">
              <div className="md:col-start-1 md:row-start-1 md:self-end">
                <p className={eyebrowClass}>NAJEM SPLIT</p>
                <h1 id="split-title" className="mt-2 font-serif text-[clamp(2rem,7.6vw,3.5rem)] leading-[1.08] tracking-tight text-white md:text-[clamp(2.4rem,4.6vw,4.25rem)]">
                  <span className="block">Wynajmij mieszkanie.</span>{" "}
                  <span className="mt-1 block text-amber-300">Prowizję rozłóż na 12 rat.</span>
                </h1>
              </div>

              <p className={`max-w-md text-base sm:text-lg md:col-start-1 md:row-start-2 ${bodyClass}`}>
                Kompleksowe pośrednictwo w wynajmie mieszkania. Płacisz w 12 ratach bez odsetek, a dokumenty i rozliczenia masz w Strefie Najmu.
              </p>

              <div className="min-w-0 md:col-start-2 md:row-span-3 md:row-start-1 md:self-center">
                <HomeSplitCalculator />
              </div>

              <div className="flex flex-col items-center gap-1 min-[450px]:flex-row min-[450px]:gap-5 md:col-start-1 md:row-start-3 md:flex-wrap">
                <a href="#contact" className={`w-full min-[450px]:w-auto ${primaryCtaClass}`}>Zgłoś mieszkanie</a>
                <a href="/pl/najem-split" className={textLinkClass}>Poznaj Najem Split <span aria-hidden="true">→</span></a>
              </div>
            </div>

            <ul className="mt-6 grid gap-y-1 rounded-2xl bg-[#0A2530]/90 px-4 py-2 ring-1 ring-white/10 sm:grid-cols-3 sm:gap-x-4 sm:px-5 sm:py-3 md:mt-9">
              {benefits.map(({ title, note, href }) => (
                <li key={title}>
                  <a href={href} className={`flex min-h-11 items-start gap-2 py-2 text-sm font-semibold text-white hover:text-amber-200 ${focusClass}`}>
                    <span aria-hidden="true" className="text-amber-300">✓</span>
                    <span>{title}{note && <span className="block text-xs font-normal text-neutral-300">{note}</span>}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section id="services" aria-labelledby="co-nas-wyroznia" className={`scroll-mt-20 ${sectionSpacing}`}>
          <Container>
            <div id="dla-wlascicieli" className="scroll-mt-20">
              <h2 id="co-nas-wyroznia" className={`scroll-mt-20 ${headingClass}`}>Dlaczego warto wynająć mieszkanie z nami?</h2>
            </div>
            <ul className="mt-5 grid gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
              {advantages.map(({ title, accent, description }) => (
                <li key={title} className={`min-w-0 bg-[#0A2530] p-4 sm:p-5 ${panelClass}`}>
                  <h3 className="font-semibold leading-snug text-white">
                    <span className="mb-1.5 block font-serif text-2xl font-normal leading-tight text-amber-300 sm:text-3xl">{accent}</span>{" "}
                    {title}
                  </h3>
                  <p className={`mt-2 text-sm ${bodyClass}`}>{description}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <HomeRentalZone />

        <section id="jak-to-dziala" aria-labelledby="process-title" className={`scroll-mt-20 ${sectionSpacing}`}>
          <Container>
            <h2 id="process-title" className={headingClass}>Jak to działa?</h2>
            <ol role="list" className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-5">
              {processSteps.map((step, index) => (
                <li key={step} className={`flex flex-col items-start gap-2 bg-[#123746] p-4 sm:gap-3 xl:flex-row xl:items-center ${panelClass}`}>
                  <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-amber-300/15 text-sm font-semibold text-amber-100 ring-1 ring-amber-200/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-semibold leading-snug text-white">{step}</h3>
                </li>
              ))}
            </ol>
            <p className={`mt-4 ${bodyClass}`}>Raty i cały najem pod kontrolą.</p>
            <a href="/pl/landlord#process" className={`mt-3 ${textLinkClass}`}>
              Zobacz pełny zakres współpracy <span aria-hidden="true">→</span>
            </a>
          </Container>
        </section>

        <div className="pb-10 sm:pb-14">
          <Container>
            <a href="/pl/najem-solo" className={`flex items-center justify-between gap-3 rounded-2xl bg-white/5 px-4 py-3 text-sm text-neutral-200 ring-1 ring-white/10 transition hover:bg-white/10 sm:px-5 ${focusClass}`}>
              <span>Wolisz zapłacić jednorazowo? <strong className="font-semibold text-amber-200">Poznaj Najem Solo</strong></span>
              <span aria-hidden="true" className="text-amber-300">→</span>
            </a>
          </Container>
        </div>

        <section id="uslugi-dodatkowe" aria-labelledby="additional-services-title" className="scroll-mt-20 pb-10 sm:pb-14">
          <Container>
            <h2 id="additional-services-title" className={headingClass}>Dodatkowe możliwości</h2>
            <p className={`mt-3 max-w-3xl ${bodyClass}`}>
              Strefa Najmu obejmuje bezpłatny dostęp do informacji o najmie, dokumentów i rozliczeń. Asystent Najmu (5% miesięcznie) i sprzątanie to dodatkowe usługi płatne.
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4">
              {additionalServices.map(({ title, description, price, note, href }) => (
                <li key={title} className="min-w-0">
                  <a href={href} className={`group flex h-full flex-col bg-white/5 p-4 transition hover:bg-white/10 hover:ring-amber-300/40 sm:p-5 ${panelClass} ${focusClass}`}>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-serif text-xl text-white sm:text-2xl">{title}</h3>
                      <span aria-hidden="true" className="text-amber-300 transition group-hover:translate-x-1">→</span>
                    </div>
                    <p className={`mb-3 mt-1 text-sm ${bodyClass}`}>{description}</p>
                    <p className="mt-auto text-sm font-semibold text-amber-300">{price}</p>
                    {note && <p className="mt-1 text-xs text-neutral-200/80">{note}</p>}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section id="faq" aria-labelledby="faq-title" className={`scroll-mt-20 border-t border-white/10 bg-[#0A2530]/55 ${sectionSpacing}`}>
          <Container>
            <div className="mx-auto max-w-5xl">
              <h2 id="faq-title" className={`mb-5 ${headingClass}`}>Najczęściej zadawane pytania</h2>
              <FaqAccordion items={faqItems} />
            </div>
          </Container>
        </section>

        <section id="contact" aria-labelledby="contact-title" className={`scroll-mt-20 border-y border-white/10 bg-[#0A2530] ${sectionSpacing}`}>
          <Container>
            <div className="mx-auto grid max-w-5xl items-start gap-6 md:grid-cols-2 lg:gap-10">
              <div>
                <h2 id="contact-title" className={headingClass}>Masz mieszkanie do wynajęcia?</h2>
                <p className={`mt-3 max-w-md ${bodyClass}`}>
                  Zostaw numer telefonu. Oddzwonimy i omówimy możliwości współpracy.
                </p>
              </div>

              <div className="min-w-0">
                <div className={`bg-[#123746] p-4 sm:p-6 ${panelClass}`}>
                  <HomeInquiry />
                </div>
                <p className="mt-5 text-sm font-semibold text-white">Wolisz napisać?</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {messengerOptions.map(({ label, href, Icon }) => (
                    <li key={label}>
                      <a href={href} className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#123746] px-3 py-2 text-sm font-semibold text-amber-100 ring-1 ring-amber-300/50 transition hover:bg-white/10 hover:text-white ${focusClass}`}>
                        <Icon className="size-5 text-amber-300" />
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
                <a href={homeContactLinks.phone.href} className={`mt-1 ${textLinkClass}`}>
                  <PhoneIcon className="size-4" />
                  Zadzwoń
                </a>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <SiteFooterPl lookup={<PropertyLookup />} />
      <HomeMobileBar />
    </div>
  );
}
