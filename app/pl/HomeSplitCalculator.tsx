"use client";

import { useState } from "react";
import { Container } from "../../components/layout/Container";
import homeStyles from "./home.module.css";

const installmentCount = 12;
const minimumSliderRent = 1_000;
const maximumSliderRent = 15_000;
const defaultRent = 4_800;
const sliderStep = 100;
const groszePerZloty = 100;
const cardClass = `min-w-0 bg-[var(--home-panel)] p-4 text-white sm:p-6 ${homeStyles.panel}`;
const paymentHeadingClass = "text-xs font-semibold tracking-wider";

function parseRentGrosze(value: string) {
  const parts = value.trim().match(/^(\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)?(?:[.,](\d{1,2}))?$/);
  if (!parts) return null;

  const whole = (parts[1] ?? "").replace(/[ \u00a0\u202f]/g, "");
  const fraction = (parts[2] ?? "").padEnd(2, "0");
  const grosze = Number(whole + fraction);

  return Number.isSafeInteger(grosze) && grosze > 0 ? grosze : null;
}

function formatAmount(zlotys: number) {
  return String(zlotys).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
}

function formatCurrency(zlotys: number | null) {
  return zlotys === null ? "—" : `${formatAmount(zlotys)}\u00a0zł`;
}

export default function HomeSplitCalculator() {
  const [rent, setRent] = useState(() => formatAmount(defaultRent));
  const [isEditingRent, setIsEditingRent] = useState(false);
  const commission = parseRentGrosze(rent);
  const invalid = commission === null;
  const sliderRent = invalid
    ? defaultRent
    : Math.min(maximumSliderRent, Math.max(minimumSliderRent, Math.round(commission / (groszePerZloty * sliderStep)) * sliderStep));

  // Keep the parsed amount exact. Round the total and average only for display.
  const displayedCommission = invalid ? null : Math.round(commission / groszePerZloty);
  const installment = invalid ? null : Math.round(commission / (groszePerZloty * installmentCount));
  const total = formatCurrency(displayedCommission);
  const installmentSummary = installment === null ? "—" : `${installmentCount} × ${formatCurrency(installment)}`;

  return (
    <section
      id="najem-split"
      aria-labelledby="home-split-title"
      className={`scroll-mt-20 ${homeStyles.section} ${homeStyles.commissionSection}`}
    >
      <Container>
        <p className="text-xs font-semibold tracking-[0.14em]">
          JEDNA USŁUGA · DWA SPOSOBY PŁATNOŚCI
        </p>
        <h2 id="home-split-title" className={`mt-3 ${homeStyles.sectionHeading}`}>
          Ta sama prowizja. Mniejszy ciężar dla budżetu.
        </h2>

        <div className="mt-5 grid gap-x-5 gap-y-4 sm:mt-6 lg:grid-cols-[minmax(0,52fr)_minmax(0,48fr)]">
          <div className={cardClass}>
            <h3 className={paymentHeadingClass}>NAJEM SOLO · JEDNORAZOWO</h3>
            <div aria-hidden="true" className="mt-3 rounded-xl bg-sky-200 px-3 py-2 text-center font-serif text-2xl tabular-nums text-[var(--home-background)]">
              {total}
            </div>
            <p className="mt-2 text-sm text-neutral-200/90">1 płatność · {total}</p>

            <div className="mt-4 border-t border-[var(--home-border)] pt-4">
              <h3 className={paymentHeadingClass}>NAJEM SPLIT · 12 RAT</h3>
              <div aria-hidden="true" className={`mt-3 ${homeStyles.installmentGridContainer}`}>
                <div className={homeStyles.installmentGrid}>
                  {Array.from({ length: installmentCount }, (_, index) => (
                    <div key={index} className="grid content-center gap-0.5 rounded-md bg-amber-300 py-2 text-center text-xs tabular-nums text-[var(--home-background)]">
                      <span className="opacity-75">{index + 1}</span>
                      <strong className="[overflow-wrap:anywhere]">{installment === null ? "—" : formatAmount(installment)}</strong>
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-2 text-sm font-semibold text-amber-200">{installmentSummary}</p>
              <dl className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <dt className="text-sm text-neutral-200/90">Łączna prowizja</dt>
                <dd className="font-serif text-2xl tabular-nums">{total}</dd>
              </dl>
              <p className="mt-1 text-sm font-semibold text-amber-200">0 zł odsetek</p>
            </div>
          </div>

          <a
            href="/pl/najem-solo"
            className="inline-flex min-h-11 items-center gap-2 justify-self-start text-sm font-semibold underline decoration-[var(--home-panel)]/50 underline-offset-4 hover:decoration-current lg:col-start-1 lg:row-start-2"
          >
            Poznaj Najem Solo <span aria-hidden="true">→</span>
          </a>

          <div
            role="group"
            aria-labelledby="home-split-calculator-title"
            className={`flex flex-col gap-4 lg:col-start-2 lg:row-start-1 ${cardClass}`}
          >
            <h3 id="home-split-calculator-title" className="font-serif text-3xl leading-tight">Oblicz swoją prowizję</h3>

            <div className="min-w-0">
              <div className="flex items-center justify-between gap-3">
                <label htmlFor="home-split-rent" className="shrink-0 text-sm font-semibold text-white">
                  Czynsz najmu
                </label>
                <div className="relative w-36 min-w-0">
                  <input
                    id="home-split-rent"
                    type="text"
                    inputMode="decimal"
                    value={isEditingRent || displayedCommission === null ? rent : formatAmount(displayedCommission)}
                    onFocus={() => setIsEditingRent(true)}
                    onChange={(event) => setRent(event.currentTarget.value)}
                    onBlur={() => {
                      setIsEditingRent(false);
                      if (commission !== null && commission % groszePerZloty === 0) {
                        setRent(formatAmount(commission / groszePerZloty));
                      }
                    }}
                    aria-invalid={invalid || undefined}
                    aria-describedby={invalid ? "home-split-rent-unit home-split-rent-error" : "home-split-rent-unit"}
                    className="min-h-11 w-full min-w-0 rounded-xl bg-white/5 py-2 pl-3 pr-9 text-base font-semibold tabular-nums text-white ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-amber-300 aria-invalid:ring-rose-300 aria-invalid:focus:ring-amber-300"
                  />
                  <span id="home-split-rent-unit" className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-neutral-200">zł</span>
                </div>
              </div>
              <input
                type="range"
                min={minimumSliderRent}
                max={maximumSliderRent}
                step={sliderStep}
                value={sliderRent}
                aria-label="Miesięczny czynsz najmu – suwak"
                aria-valuetext={formatCurrency(sliderRent)}
                onChange={(event) => setRent(formatAmount(event.currentTarget.valueAsNumber))}
                className="mt-1 block h-8 w-full min-w-0 cursor-pointer accent-amber-400 [color-scheme:dark]"
              />
              <div className="flex justify-between gap-2 text-xs text-neutral-200" aria-hidden="true">
                <span>{formatCurrency(minimumSliderRent)}</span>
                <span>{formatCurrency(maximumSliderRent)}</span>
              </div>
              {invalid && (
                <p id="home-split-rent-error" className="mt-2 text-sm text-rose-300">
                  Wpisz kwotę większą niż 0 zł, z maksymalnie dwoma miejscami po przecinku.
                </p>
              )}
            </div>

            <div className="min-w-0 border-t border-[var(--home-border)] pt-3">
              <dl aria-live="polite" aria-atomic="true">
                <div>
                  <dt className="sr-only">Twoja miesięczna rata</dt>
                  <dd className="font-serif text-3xl leading-tight tabular-nums text-amber-300 [overflow-wrap:anywhere] sm:text-4xl">
                    {installmentSummary}
                  </dd>
                </div>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-2 text-sm text-neutral-200/90">
                  <dt>Całkowita prowizja:</dt>
                  <dd className="min-w-0 font-semibold tabular-nums [overflow-wrap:anywhere]">{total}</dd>
                </div>
              </dl>
              <p className="mt-1 text-sm text-neutral-200/90">
                <strong className="font-semibold text-amber-200">0 zł odsetek</strong> · Cena brutto
              </p>
            </div>

            <div className="mt-auto">
              <a href="/pl/najem-split" className={homeStyles.primaryButton}>Poznaj Najem Split</a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
