"use client";

import { useState } from "react";
import homeStyles from "./home.module.css";

const installmentCount = 12;
const firstInstallmentCount = installmentCount - 1;
const minimumSliderRent = 1_000;
const maximumSliderRent = 15_000;
const defaultRent = 5_000;
const sliderStep = 100;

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
    <div className={`min-w-0 bg-[#123746] p-5 sm:p-7 ${homeStyles.panel}`} role="group" aria-labelledby="home-split-calculator-title">
      <h2 id="home-split-calculator-title" className="font-serif text-2xl text-white sm:text-3xl">
        Oblicz swoją ratę
      </h2>

      <div className="mt-4">
        <label htmlFor="home-split-rent" className="block text-sm font-semibold text-white">
          Miesięczny czynsz najmu
        </label>
        <div className="relative mt-2">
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
            className="w-full min-w-0 rounded-xl bg-white/5 px-4 py-3 pr-12 text-base font-semibold tabular-nums text-white ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-amber-300 aria-invalid:ring-rose-300 aria-invalid:focus:ring-amber-300"
          />
          <span id="home-split-rent-unit" className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-neutral-200">zł</span>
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
          className="mt-2 block h-8 w-full min-w-0 cursor-pointer accent-amber-400 [color-scheme:dark]"
        />
        <div className="flex justify-between gap-2 text-sm text-neutral-200" aria-hidden="true">
          <span>{formatCurrency(minimumSliderRent * 100)}</span>
          <span>{formatCurrency(maximumSliderRent * 100)}</span>
        </div>
        {invalid && (
          <p id="home-split-rent-error" className="mt-2 text-sm text-rose-300">
            Wpisz kwotę większą niż 0 zł, z maksymalnie dwoma miejscami po przecinku.
          </p>
        )}
      </div>

      <dl className="mt-4 rounded-xl bg-[#0A2530] p-4 ring-1 ring-white/10" aria-live="polite" aria-atomic="true">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <dt className="text-sm text-neutral-200/90">Całkowita prowizja</dt>
          <dd className="ml-auto min-w-0 break-words text-right text-sm font-semibold tabular-nums">{formatCurrency(commission)}</dd>
        </div>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-white/10 pt-4">
          <dt className="text-sm font-semibold">Twoja miesięczna rata</dt>
          <dd className="ml-auto min-w-0 break-words text-right">
            <span className="block font-serif text-4xl leading-tight tabular-nums text-amber-300 [overflow-wrap:anywhere] sm:text-5xl">{formatCurrency(installment)}</span>
            {installment !== null && <span className="mt-1 block text-sm text-neutral-200/90">× 12 miesięcy</span>}
          </dd>
        </div>
        {hasRoundingAdjustment && (
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm text-neutral-200/90">
            <dt>Ostatnia rata po zaokrągleniu</dt>
            <dd className="ml-auto min-w-0 break-words text-right font-semibold tabular-nums">{formatCurrency(lastInstallment)}</dd>
          </div>
        )}
      </dl>

      <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm font-semibold text-amber-200">
        <li>12 rat</li>
        <li>0 zł odsetek</li>
        <li className="font-normal text-neutral-200/75">Cena brutto</li>
      </ul>
    </div>
  );
}
