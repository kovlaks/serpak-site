"use client";

import { useState } from "react";

const installmentCount = 12;
const firstInstallmentCount = installmentCount - 1;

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
  const [rent, setRent] = useState("3\u00a0600");
  const commission = parseRentGrosze(rent);
  const installment = commission === null
    ? null
    : Math.min(Math.round(commission / installmentCount), Math.floor(commission / firstInstallmentCount));
  const lastInstallment = commission === null || installment === null
    ? null
    : commission - firstInstallmentCount * installment;
  const hasRoundingAdjustment = lastInstallment !== installment;
  const invalid = commission === null;

  return (
    <div className="min-w-0 rounded-2xl bg-[#0A2530]/95 p-4 shadow-[0_8px_24px_rgba(0,0,0,0.28)] ring-1 ring-amber-300/30 sm:p-6" role="group" aria-labelledby="home-split-calculator-title">
      <h2 id="home-split-calculator-title" className="font-serif text-2xl leading-tight text-white sm:text-3xl">
        Oblicz swoją ratę
      </h2>

      <div className="mt-3 sm:mt-4">
        <label htmlFor="home-split-rent" className="block text-sm font-semibold text-neutral-100">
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
            aria-describedby={invalid ? "home-split-rent-unit home-split-rent-basis home-split-rent-error" : "home-split-rent-unit home-split-rent-basis"}
            className="w-full min-w-0 rounded-xl bg-white/5 px-4 py-2.5 pr-12 text-base font-semibold tabular-nums text-white ring-1 ring-white/15 focus:outline-none focus:ring-2 focus:ring-amber-300"
          />
          <span id="home-split-rent-unit" className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-neutral-200">zł</span>
        </div>
        {invalid && (
          <p id="home-split-rent-error" className="mt-2 text-sm text-amber-200">
            Wpisz kwotę większą niż 0 zł, z maksymalnie dwoma miejscami po przecinku.
          </p>
        )}
      </div>

      <dl className="mt-3 rounded-xl bg-[#123746] px-3 py-2.5 ring-1 ring-white/10 sm:mt-4 sm:px-4" aria-live="polite" aria-atomic="true">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <dt className="text-sm text-neutral-200">Całkowita prowizja</dt>
          <dd className="min-w-0 break-words text-sm font-semibold tabular-nums text-white">{formatCurrency(commission)}</dd>
        </div>
        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-white/10 pt-2">
          <dt className="text-sm font-semibold text-white">Twoja miesięczna rata</dt>
          <dd className="min-w-0 break-words text-right">
            <span className="block font-serif text-3xl leading-tight tabular-nums text-amber-300 sm:text-4xl">{formatCurrency(installment)}</span>
            {installment !== null && <span className="block text-xs text-neutral-200">× 12 miesięcy</span>}
          </dd>
        </div>
        {hasRoundingAdjustment && (
          <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs text-neutral-200">
            <dt>Ostatnia rata po zaokrągleniu</dt>
            <dd className="min-w-0 break-words font-semibold tabular-nums">{formatCurrency(lastInstallment)}</dd>
          </div>
        )}
      </dl>

      <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-amber-200">
        <li>12 rat</li>
        <li>0 zł odsetek</li>
        <li className="text-neutral-200">Cena brutto</li>
      </ul>
      <p className="mt-2 text-xs leading-relaxed text-neutral-200/90">
        Kalkulacja ma charakter orientacyjny. <span id="home-split-rent-basis">Podstawą jest wyłącznie bazowy czynsz najmu.</span>
      </p>
    </div>
  );
}
