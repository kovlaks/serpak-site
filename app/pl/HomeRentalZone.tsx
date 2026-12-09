import { Button } from "../../components/layout/Button";
import { Container } from "../../components/layout/Container";
import { DemoOwnerSections, DemoRentalStatus } from "./owner-demo/DemoOwnerContent";
import { ownerDemoPath } from "./owner-demo/path";
import homeStyles from "./home.module.css";
import demoStyles from "./home-rental-zone.module.css";

const features = [
  "Aktualizacje dotyczące przebiegu najmu",
  "Raty i płatności najemcy w jednym miejscu",
  "Dokumenty zawsze pod ręką",
  "Zgłaszanie zapotrzebowania na dodatkowe usługi bezpośrednio z panelu.",
];

export function HomeRentalZone() {
  return (
    <section
      id="strefa-najmu"
      aria-labelledby="strefa-najmu-title"
      className={`scroll-mt-24 ${homeStyles.section} ${homeStyles.ownerSection}`}
    >
      <Container className="grid items-center gap-7 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-9 lg:gap-16">
        <div className="min-w-0">
          <p className={homeStyles.eyebrow}>STREFA NAJMU</p>
          <h2 id="strefa-najmu-title" className={`mt-3 max-w-lg ${homeStyles.sectionHeading}`}>
            Twoje mieszkanie pod kontrolą.
          </h2>
          <p className={`mt-4 max-w-md ${homeStyles.sectionCopy}`}>
            Dokumenty, rozliczenia i informacje dotyczące najmu w jednym miejscu.
          </p>
          <ul className="mt-5 grid gap-3">
            {features.map((feature) => (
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
            Strefa Najmu jest bezpłatna dla właścicieli, którzy wynajęli mieszkanie przez nas. Dodatkowe usługi są opcjonalne.
          </p>
          <Button href="#podglad-strefy-najmu" className="mt-5 gap-2 text-center">
            Zobacz, jak działa Strefa Najmu <span aria-hidden="true">→</span>
          </Button>
        </div>

        <div id="podglad-strefy-najmu" className="w-full min-w-0 scroll-mt-20">
          <h3 className="flex items-center gap-2 font-serif text-2xl text-white">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
              strokeLinejoin="round" aria-hidden="true" className="size-5 shrink-0 text-amber-300">
              <path d="M5 3v15l4-4 3 6 3-1.5-3-6h6L5 3Z" />
            </svg>
            Przetestuj panel właściciela
          </h3>
          <p className={`mb-4 mt-1 text-sm ${homeStyles.sectionCopy}`}>
            Kliknij wybraną sekcję i sprawdź, jak działa Strefa Najmu.
          </p>
          <div className={`${demoStyles.widget} ${homeStyles.panel}`}>
            <header>
              <div className={demoStyles.widgetTitle}>
                <p className="font-serif text-xl sm:text-2xl">Strefa właściciela</p>
                <span className={demoStyles.demoBadge}>DEMO</span>
              </div>
              <p className={demoStyles.demoNote}>Wersja demonstracyjna · Przykładowe dane</p>
            </header>
            <DemoRentalStatus />
            <div className={demoStyles.widgetSections}>
              <DemoOwnerSections compact />
            </div>
          </div>
          <Button href={ownerDemoPath} className="mt-4 min-h-11 gap-2 text-center">
            Otwórz pełną wersję demo <span aria-hidden="true">→</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}
