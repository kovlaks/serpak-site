import { Container } from "../../components/layout/Container";
import styles from "./home.module.css";

const timeline = [
  {
    months: [1, 2, 3, 4, 5, 6, 7, 8],
    label: "Miesiące 1–8 · Poprzedni najem",
    color: "bg-[var(--home-background)] text-white ring-1 ring-inset ring-white/15",
  },
  {
    months: [9],
    label: "Miesiąc 9 · Poszukiwanie najemcy",
    color: "bg-amber-300/20 text-amber-100 ring-1 ring-inset ring-amber-200/30",
  },
  {
    months: [10, 11, 12],
    label: "Miesiące 10–12 · Przyszłe raty",
    color: "bg-amber-300 text-[#0C2D3A]",
  },
];

export function HomeTenantDiscount() {
  return (
    <section aria-labelledby="tenant-discount-title" className={`${styles.section} ${styles.ownerSection} ${styles.lightSection}`}>
      <Container className="grid gap-5 md:grid-cols-[minmax(0,9fr)_minmax(0,11fr)] md:grid-rows-[1fr_auto_auto_1fr] md:gap-x-9 md:gap-y-0 lg:gap-x-16">
        <div className="min-w-0 md:col-start-1 md:row-start-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--home-panel)]">NAJEM SPLIT</p>
          <h2 id="tenant-discount-title" className={`mt-3 ${styles.sectionHeading}`}>Zmiana najemcy z rabatem</h2>
          <p className="mt-4 max-w-md leading-relaxed text-[#0C2D3A]/80">
            Jeśli najemca wyprowadzi się wcześniej, pozostałe przyszłe raty mogą obniżyć koszt znalezienia kolejnego najemcy.
          </p>
        </div>

        <div className="min-w-0 rounded-2xl border border-[var(--home-border)] bg-[var(--home-panel)] p-4 sm:p-6 md:col-start-2 md:row-span-4 md:row-start-1">
          <h3 className="font-serif text-2xl text-white">Przykład</h3>
          <div className={`mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm ${styles.sectionCopy}`}>
            <p>Czynsz: <strong className="whitespace-nowrap text-white">3 600 zł</strong></p>
            <p className="whitespace-nowrap font-semibold text-white">12 × 300 zł</p>
          </div>
          <figure className="mt-4">
            <div aria-hidden="true" className="grid grid-cols-6 gap-1.5 sm:gap-2">
              {timeline.flatMap(({ months, color }) => months.map((month) => (
                <span key={month} className={`flex h-9 items-center justify-center rounded-lg text-sm font-semibold tabular-nums sm:h-10 ${color}`}>
                  {month}
                </span>
              )))}
            </div>
            <figcaption className="mt-4">
              <ul role="list" className={`grid gap-1.5 text-sm ${styles.sectionCopy}`}>
                {timeline.map(({ label, color }) => (
                  <li key={label} className="flex items-start gap-2">
                    <span aria-hidden="true" className={`mt-1.5 size-2.5 shrink-0 rounded-sm ${color}`} />
                    {label}
                  </li>
                ))}
              </ul>
            </figcaption>
          </figure>
          <dl className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[var(--home-border)] pt-3">
            <dt className="text-sm font-semibold text-white">Możliwy rabat</dt>
            <dd className={`whitespace-nowrap ${styles.advantageValue}`}>900 zł</dd>
          </dl>
        </div>

        <a href="/pl/najem-split#rabat" className={`${styles.primaryButton} justify-self-start md:col-start-1 md:row-start-3 md:mt-5`}>
          Zobacz, jak działa rabat →
        </a>
      </Container>
    </section>
  );
}
