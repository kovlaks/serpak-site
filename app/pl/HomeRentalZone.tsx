import { Button } from "../../components/layout/Button";
import { Container } from "../../components/layout/Container";
import homeStyles from "./home.module.css";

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
      className={`scroll-mt-24 ${homeStyles.section} ${homeStyles.ownerSection}`}
    >
      <Container className="grid items-center gap-7 md:grid-cols-2 md:gap-9 lg:gap-16">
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

        <figure
          id="podglad-strefy-najmu"
          className={`w-full min-w-0 max-w-xl scroll-mt-20 justify-self-center bg-[#123746] p-5 sm:p-7 md:justify-self-end ${homeStyles.panel}`}
        >
          <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-white/10 pb-4">
            <span className="font-serif text-2xl text-white sm:text-3xl">Strefa Najmu</span>
            <span className="text-sm text-neutral-200/75">Przykładowe dane</span>
          </figcaption>
          <ol role="list" className="grid gap-3 text-sm font-semibold text-white">
            {exampleEvents.map((event) => (
              <li key={event} className="flex min-h-11 items-center gap-3 rounded-xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
                <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-amber-300" />
                {event}
              </li>
            ))}
          </ol>
        </figure>
      </Container>
    </section>
  );
}
