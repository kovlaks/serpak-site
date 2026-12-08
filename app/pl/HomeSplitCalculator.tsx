"use client";

import { useState } from "react";
import styles from "./home-split-and-portal.module.css";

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
    <div className={styles.calculator} role="group" aria-labelledby="home-split-calculator-title">
      <h2 id="home-split-calculator-title" className="font-serif text-2xl leading-tight sm:text-3xl">
        Oblicz swoją ratę
      </h2>

      <div className="mt-3 sm:mt-4">
        <label htmlFor="home-split-rent" className="block text-sm font-semibold">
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
            className={`w-full min-w-0 px-4 py-2.5 pr-12 text-base font-semibold tabular-nums ${styles.rentInput}`}
          />
          <span id="home-split-rent-unit" className={`pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm ${styles.mutedText}`}>zł</span>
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
          className={`mt-1 block w-full min-w-0 ${styles.rentSlider}`}
        />
        <div className={`flex justify-between gap-2 ${styles.calculatorNote} ${styles.mutedText}`} aria-hidden="true">
          <span>{formatCurrency(minimumSliderRent * 100)}</span>
          <span>{formatCurrency(maximumSliderRent * 100)}</span>
        </div>
        {invalid && (
          <p id="home-split-rent-error" className={`mt-2 text-sm ${styles.rentError}`}>
            Wpisz kwotę większą niż 0 zł, z maksymalnie dwoma miejscami po przecinku.
          </p>
        )}
      </div>

      <dl className={`mt-3 px-3 py-3 sm:mt-4 sm:px-4 ${styles.result}`} aria-live="polite" aria-atomic="true">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <dt className={`text-sm ${styles.mutedText}`}>Całkowita prowizja</dt>
          <dd className="ml-auto min-w-0 break-words text-right text-sm font-semibold tabular-nums">{formatCurrency(commission)}</dd>
        </div>
        <div className={`mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 pt-2 ${styles.installment}`}>
          <dt className="text-sm font-semibold">Twoja miesięczna rata</dt>
          <dd className="ml-auto min-w-0 break-words text-right">
            <span className={`block font-serif leading-none tabular-nums ${styles.installmentAmount}`}>{formatCurrency(installment)}</span>
            {installment !== null && <span className={`mt-1 block ${styles.calculatorNote} ${styles.mutedText}`}>× 12 miesięcy</span>}
          </dd>
        </div>
        {hasRoundingAdjustment && (
          <div className={`mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 ${styles.calculatorNote} ${styles.mutedText}`}>
            <dt>Ostatnia rata po zaokrągleniu</dt>
            <dd className="ml-auto min-w-0 break-words text-right font-semibold tabular-nums">{formatCurrency(lastInstallment)}</dd>
          </div>
        )}
      </dl>

      <ul className={`mt-3 flex flex-wrap gap-x-3 gap-y-1 font-semibold ${styles.calculatorNote} ${styles.calculatorTerms}`}>
        <li>12 rat</li>
        <li>0 zł odsetek</li>
        <li className={styles.mutedText}>Cena brutto</li>
      </ul>
    </div>
  );
}
