"use client";

import { useState } from "react";
import homeStyles from "./home.module.css";

const installmentCount = 12;
const firstInstallmentCount = installmentCount - 1;
const minimumSliderRent = 1_000;
const maximumSliderRent = 15_000;
const defaultRent = 4_800;
const sliderStep = 100;
const focusClass = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300";

function parseRentGrosze(value: string) {
  const parts = value.trim().match(/^(\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)?(?:[.,](\d{1,2}))?$/);
  if (!parts) return null;

  const whole = (parts[1] ?? "").replace(/[ \u00a0\u202f]/g, "");
  const fraction = (parts[2] ?? "").padEnd(2, "0");
  const grosze = Number(whole + fraction);

  return Number.isSafeInteger(grosze) && grosze > 0 ? grosze : null;
}

function formatAmount(grosze: number) {
  const whole = String(Math.floor(grosze / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
  const fraction = grosze % 100;

  return fraction ? `${whole},${String(fraction).padStart(2, "0")}` : whole;
}

function formatCurrency(grosze: number | null) {
  return grosze === null ? "—" : `${formatAmount(grosze)}\u00a0zł`;
}

export default function HomeSplitCalculator() {
  const [rent, setRent] = useState(() => formatAmount(defaultRent * 100));
  const commission = parseRentGrosze(rent);
  const sliderRent = commission === null
    ? defaultRent
    : Math.min(maximumSliderRent, Math.max(minimumSliderRent, Math.round(commission / (100 * sliderStep)) * sliderStep));
  const installment = commission === null
    ? null
    : Math.min(Math.round(commission / installmentCount), Math.floor(commission / firstInstallmentCount));
  const lastInstallment = commission === null || installment === null
    ? null
    : commission - firstInstallmentCount * installment;
  const hasRoundingAdjustment = lastInstallment !== installment;
  const invalid = commission === null;

  return (
    <div
      id="najem-split"
      className={`grid min-w-0 scroll-mt-20 items-center gap-4 bg-[#123746] p-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_auto] lg:gap-8 ${homeStyles.panel}`}
      role="group"
      aria-labelledby="home-split-calculator-title"
    >
      <h2 id="home-split-calculator-title" className="sr-only">
        Oblicz swoją ratę
      </h2>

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
              value={rent}
              onChange={(event) => setRent(event.currentTarget.value)}
              onBlur={() => {
                if (commission !== null) setRent(formatAmount(commission));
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
          aria-valuetext={formatCurrency(sliderRent * 100)}
          onChange={(event) => setRent(formatAmount(event.currentTarget.valueAsNumber * 100))}
          className={`mt-1 block h-8 w-full min-w-0 cursor-pointer accent-amber-400 [color-scheme:dark] ${focusClass}`}
        />
        <div className="flex justify-between gap-2 text-xs text-neutral-200" aria-hidden="true">
          <span>{formatCurrency(minimumSliderRent * 100)}</span>
          <span>{formatCurrency(maximumSliderRent * 100)}</span>
        </div>
        {invalid && (
          <p id="home-split-rent-error" className="mt-2 text-sm text-rose-300">
            Wpisz kwotę większą niż 0 zł, z maksymalnie dwoma miejscami po przecinku.
          </p>
        )}
      </div>

      <div className="min-w-0 border-t border-white/10 pt-3 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
        <dl aria-live="polite" aria-atomic="true">
          <div>
            <dt className="sr-only">Twoja miesięczna rata</dt>
            <dd className="flex flex-wrap items-baseline gap-x-2 tabular-nums">
              {installment !== null && (
                <span className="text-lg text-amber-200">{hasRoundingAdjustment ? firstInstallmentCount : installmentCount} × </span>
              )}
              <span className="min-w-0 font-serif text-3xl leading-tight text-amber-300 [overflow-wrap:anywhere] sm:text-4xl">
                {formatCurrency(installment)}
              </span>
            </dd>
          </div>
          {hasRoundingAdjustment && (
            <div className="mt-1 flex flex-wrap items-baseline gap-x-2 text-sm text-neutral-200/90">
              <dt>Ostatnia rata po zaokrągleniu</dt>
              <dd className="min-w-0 font-semibold tabular-nums [overflow-wrap:anywhere]">{formatCurrency(lastInstallment)}</dd>
            </div>
          )}
          <div className="mt-1 flex flex-wrap items-baseline gap-x-2 text-sm text-neutral-200/90">
            <dt>Całkowita prowizja</dt>
            <dd className="min-w-0 font-semibold tabular-nums [overflow-wrap:anywhere]">{formatCurrency(commission)}</dd>
          </div>
        </dl>
        <ul className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-neutral-200/90">
          <li className="font-semibold text-amber-200">0 zł odsetek</li>
          <li aria-hidden="true">·</li>
          <li>Cena brutto</li>
        </ul>
      </div>

      <div>
        <a href="/pl/najem-split" className={`${homeStyles.primaryButton} motion-reduce:transition-none ${focusClass}`}>Poznaj Najem Split</a>
      </div>
    </div>
  );
}
