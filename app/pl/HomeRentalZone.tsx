import { Container } from "../../components/layout/Container";
import PortalSection from "./oferta/[offerId]/PortalSection";

const features = [
  "Dokumenty",
  "Rozliczenia i harmonogram płatności",
  "Informacje dotyczące najmu",
];

function PreviewFields({ labels }: { labels: string[] }) {
  return (
    <dl className="grid gap-2 min-[380px]:grid-cols-2">
      {labels.map((label) => (
        <div key={label} className="rounded-md bg-[#f6f2eb] px-3 py-2">
          <dt className="text-sm text-[#4a5b60]">{label}</dt>
          <dd>
            <span className="sr-only">Dane ukryte w podglądzie</span>
            <span aria-hidden="true" className="mt-2 block h-2 w-14 rounded-full bg-[#d5dfdf]" />
          </dd>
        </div>
      ))}
    </dl>
  );
}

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
              <li key={feature} className="flex items-center gap-3 text-sm font-semibold text-white/95 sm:text-base">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
                  strokeLinejoin="round" aria-hidden="true" className="size-5 shrink-0 text-amber-300">
                  <path d="m5 12 4 4L19 6" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <figure className="min-w-0 rounded-2xl bg-[#123746] p-3 shadow-[0_8px_24px_rgba(0,0,0,0.16)] ring-1 ring-white/10 sm:p-5">
          <figcaption className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <span className="font-serif text-xl text-white">Strefa właściciela</span>
            <span className="text-xs text-neutral-200/85">Podgląd bez danych klientów</span>
          </figcaption>
          <div className="grid gap-2 text-[#173d43]">
            <PortalSection id="podglad-rozliczen" title="Rozliczenia z agencją" icon="settlement">
              <PreviewFields labels={["Następna płatność", "Umowa z agencją"]} />
            </PortalSection>
            <PortalSection id="podglad-platnosci" title="Harmonogram płatności" icon="payments">
              <PreviewFields labels={["Najbliższy termin płatności", "Wpłaty potwierdzone"]} />
            </PortalSection>
            <PortalSection id="podglad-dokumentow" title="Dokumenty" icon="documents">
              <span className="w-fit rounded-md bg-[#f6f2eb] px-3 py-2 text-sm text-[#4a5b60]">
                Otwórz dokumenty
              </span>
            </PortalSection>
            <PortalSection id="podglad-informacji" title="Informacje o najmie" icon="details">
              <PreviewFields labels={["Początek najmu", "Koniec najmu"]} />
            </PortalSection>
          </div>
        </figure>
      </Container>
    </section>
  );
}
