import { Container } from "../../components/layout/Container";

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
      className="scroll-mt-24 border-y border-white/10 bg-[#0A2530] py-10 sm:py-14"
    >
      <Container className="grid items-center gap-6 md:grid-cols-2 lg:gap-14">
        <div className="min-w-0">
          <p className="text-sm font-semibold tracking-[0.14em] text-amber-300">STREFA NAJMU</p>
          <h2 id="strefa-najmu-title" className="mt-3 font-serif text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">
            Twoje mieszkanie pod kontrolą.
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-neutral-200/90">
            Dokumenty, rozliczenia i informacje dotyczące najmu w jednym miejscu.
          </p>
          <ul className="mt-5 grid gap-2.5">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm font-semibold text-white/95 sm:text-base">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
                  strokeLinejoin="round" aria-hidden="true" className="size-5 shrink-0 text-amber-300">
                  <path d="m5 12 4 4L19 6" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-200/90">
            Strefa Najmu jest bezpłatna dla właścicieli, którzy wynajęli mieszkanie przez nas. Dodatkowe usługi są opcjonalne.
          </p>
          <a
            href="#podglad-strefy-najmu"
            className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-amber-200 underline decoration-amber-200/50 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
          >
            Zobacz, jak działa Strefa Najmu <span aria-hidden="true">→</span>
          </a>
        </div>

        <figure
          id="podglad-strefy-najmu"
          className="min-w-0 scroll-mt-20 rounded-2xl bg-[#123746] p-3 shadow-[0_8px_24px_rgba(0,0,0,0.16)] ring-1 ring-white/10 sm:p-5"
        >
          <figcaption className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <span className="font-serif text-xl text-white">Strefa Najmu</span>
            <span className="text-xs text-neutral-200/85">Przykładowe dane</span>
          </figcaption>
          <ol role="list" className="grid gap-3 rounded-xl bg-[#f6f2eb] p-4 text-sm font-semibold text-[#173d43] sm:p-5">
            {exampleEvents.map((event) => (
              <li key={event} className="relative flex items-center gap-3 border-l border-[#d5dfdf] py-1 pl-4">
                <span aria-hidden="true" className="absolute -left-1 top-1/2 size-2 -translate-y-1/2 rounded-full bg-amber-500" />
                {event}
              </li>
            ))}
          </ol>
        </figure>
      </Container>
    </section>
  );
}
