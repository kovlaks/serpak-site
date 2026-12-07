import { Container } from "../../components/layout/Container";
import homeStyles from "./home.module.css";
import styles from "./home-split-and-portal.module.css";

const features = [
  "Aktualizacje dotyczące przebiegu najmu",
  "Raty i płatności najemcy w jednym miejscu",
  "Dokumenty zawsze pod ręką",
  "Zgłaszanie zapotrzebowania na dodatkowe usługi bezpośrednio z panelu.",
];

const exampleEvents = [
  "Dziś: 2 pokazy",
  "Zdjęcia gotowe",
  "Znaleziono najemcę",
  "Przekazanie mieszkania: 12.01",
];

export function HomeRentalZone() {
  return (
    <section
      id="strefa-najmu"
      aria-labelledby="strefa-najmu-title"
      className={`scroll-mt-24 ${styles.portal}`}
    >
      <Container className="grid items-center gap-7 md:grid-cols-2 md:gap-9 lg:gap-16">
        <div className="min-w-0">
          <p className={homeStyles.eyebrow}>STREFA NAJMU</p>
          <h2 id="strefa-najmu-title" className={`mt-3 max-w-lg font-serif ${styles.portalHeading}`}>
            Twoje mieszkanie pod kontrolą.
          </h2>
          <p className={`mt-4 max-w-md leading-relaxed ${styles.portalMuted}`}>
            Dokumenty, rozliczenia i informacje dotyczące najmu w jednym miejscu.
          </p>
          <ul className="mt-5 grid gap-2.5">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm font-medium leading-relaxed sm:text-base">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
                  strokeLinejoin="round" aria-hidden="true" className={`mt-0.5 size-5 shrink-0 ${styles.portalCheck}`}>
                  <path d="m5 12 4 4L19 6" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
          <p className={`mt-4 max-w-md text-sm leading-relaxed ${styles.portalMuted}`}>
            Strefa Najmu jest bezpłatna dla właścicieli, którzy wynajęli mieszkanie przez nas. Dodatkowe usługi są opcjonalne.
          </p>
          <a
            href="#podglad-strefy-najmu"
            className={`mt-4 gap-2 ${homeStyles.primaryButton}`}
          >
            Zobacz, jak działa Strefa Najmu <span aria-hidden="true">→</span>
          </a>
        </div>

        <figure
          id="podglad-strefy-najmu"
          className={`w-full min-w-0 max-w-xl scroll-mt-20 justify-self-center p-3 sm:p-5 md:justify-self-end ${styles.portalPreview}`}
        >
          <figcaption className={`mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pb-3 ${styles.previewCaption}`}>
            <span className="font-serif text-xl sm:text-2xl">Strefa Najmu</span>
            <span className={`text-[13px] ${styles.mutedText}`}>Przykładowe dane</span>
          </figcaption>
          <ol role="list" className="grid gap-2.5 text-sm font-semibold">
            {exampleEvents.map((event) => (
              <li key={event} className={`flex min-h-11 items-center gap-3 px-3 py-2 sm:px-4 ${styles.previewEvent}`}>
                <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${styles.previewMarker}`} />
                {event}
              </li>
            ))}
          </ol>
        </figure>
      </Container>
    </section>
  );
}
