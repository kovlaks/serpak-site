"use client";

import { useState } from "react";

const sliderMin = 1000;
const sliderMax = 15000;
const installmentCount = 12;

const calculatorCopy = {
  pl: {
    rentLabel: "Miesięczny bazowy czynsz najmu",
    rentSliderLabel: "Miesięczny bazowy czynsz najmu (suwak)",
    rentError: "Podaj poprawną kwotę od 0 zł. Możesz użyć przecinka lub kropki jako separatora dziesiętnego, maksymalnie dwa miejsca po separatorze.",
    sliderHint: "Możesz wpisać kwotę spoza zakresu suwaka.",
    monthlyInstallment: "Miesięczna rata",
    totalCommission: "Łączna prowizja brutto",
    interest: "Odsetki za rozłożenie na raty",
    firstInstallments: "Pierwsze 11 rat",
    lastInstallment: "Ostatnia rata",
    emptyValue: "—",
    calculationNote: "Kalkulacja orientacyjna dla stałego bazowego czynszu najmu, bez rabatu za ponowne pośrednictwo. Opłaty administracyjne i media nie są uwzględniane.",
  },
  ru: {
    rentLabel: "Базовая месячная арендная плата",
    rentSliderLabel: "Базовая месячная арендная плата (ползунок)",
    rentError: "Введите корректную сумму от 0 zł. Используйте запятую или точку в качестве десятичного разделителя и вводите не более двух знаков после него.",
    sliderHint: "Вы можете ввести сумму за пределами диапазона ползунка.",
    monthlyInstallment: "Ежемесячный платёж",
    totalCommission: "Общая комиссия с НДС",
    interest: "Проценты за оплату частями",
    firstInstallments: "Первые 11 платежей",
    lastInstallment: "Последний платёж",
    emptyValue: "-",
    calculationNote: "Предварительный расчёт для фиксированной базовой арендной платы без скидки при повторной сдаче квартиры через агентство. Административные платежи и коммунальные услуги не учитываются.",
  },
};

function parseGrosze(value: string) {
  const parts = value.match(/^(\d*)(?:[.,](\d{1,2}))?$/);
  if (!parts || value === "") return null;

  const grosze = Number(parts[1] + (parts[2] ?? "").padEnd(2, "0"));
  return Number.isSafeInteger(grosze) ? grosze : null;
}

function formatCurrency(grosze: number) {
  const zlotys = String(Math.floor(grosze / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
  const remainder = grosze % 100;
  const fraction = remainder ? `,${String(remainder).padStart(2, "0")}` : "";
  return `${zlotys}${fraction}\u00a0zł`;
}

function calculateInstallments(totalGrosze: number) {
  const firstInstallmentCount = installmentCount - 1;
  const installment = Math.min(
    Math.round(totalGrosze / installmentCount),
    Math.floor(totalGrosze / firstInstallmentCount),
  );
  return { installment, lastInstallment: totalGrosze - firstInstallmentCount * installment };
}

export default function CommissionCalculator({ locale = "pl" }: { locale?: "pl" | "ru" }) {
  const copy = calculatorCopy[locale];
  const [rent, setRent] = useState("3600");
  const totalGrosze = parseGrosze(rent);
  const installments = totalGrosze === null ? null : calculateInstallments(totalGrosze);
  const sliderValue = Math.min(sliderMax, Math.max(sliderMin, Math.round((totalGrosze ?? 0) / 100)));

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="min-w-0 space-y-6 rounded-2xl bg-[#0A2530] p-5 ring-1 ring-white/10 sm:p-6">
          <div>
            <label htmlFor="najem-split-rent" className="block text-sm font-semibold text-white">
              {copy.rentLabel}
            </label>
            <div className="mt-2 flex items-center gap-3">
              <input
                id="najem-split-rent"
                type="text"
                lang={locale}
                inputMode="decimal"
                value={rent}
                onChange={(event) => setRent(event.currentTarget.value)}
                aria-invalid={totalGrosze === null}
                aria-describedby={totalGrosze === null ? "najem-split-rent-error" : undefined}
                className="min-w-0 w-full rounded-xl bg-white/5 px-4 py-3 text-white ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-amber-300"
              />
              <span className="text-sm text-neutral-200">zł</span>
            </div>
            {totalGrosze === null && (
              <p id="najem-split-rent-error" className="mt-2 text-sm text-amber-200">
                {copy.rentError}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="najem-split-rent-slider" className="sr-only">
              {copy.rentSliderLabel}
            </label>
            <input
              id="najem-split-rent-slider"
              type="range"
              min={sliderMin}
              max={sliderMax}
              value={sliderValue}
              onChange={(event) => setRent(event.currentTarget.value)}
              aria-valuetext={formatCurrency(sliderValue * 100)}
              className="h-6 w-full cursor-pointer accent-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            />
            <div className="flex flex-wrap justify-between gap-x-3 text-sm text-neutral-200">
              <span>{formatCurrency(sliderMin * 100)}</span>
              <span>{formatCurrency(sliderMax * 100)}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-neutral-200/90">
              {copy.sliderHint}
            </p>
          </div>
        </div>

        <dl className="grid min-w-0 gap-4 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 sm:grid-cols-2 sm:p-6" aria-live="polite">
          <div className="min-w-0 rounded-xl bg-[#0A2530] p-4 ring-1 ring-amber-200/30 sm:col-span-2">
            <dt className="text-sm text-neutral-200">{copy.monthlyInstallment}</dt>
            <dd className="mt-1 break-words font-serif text-3xl text-amber-300">
              {installments ? formatCurrency(installments.installment) : copy.emptyValue}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="text-sm text-neutral-200">{copy.totalCommission}</dt>
            <dd className="mt-1 break-words font-semibold text-white">
              {totalGrosze === null ? copy.emptyValue : formatCurrency(totalGrosze)}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-neutral-200">{copy.interest}</dt>
            <dd className="mt-1 font-semibold text-amber-200">{formatCurrency(0)}</dd>
          </div>
          <div className="min-w-0">
            <dt className="text-sm text-neutral-200">{copy.firstInstallments}</dt>
            <dd className="mt-1 break-words font-semibold text-white">
              {installments ? `11 × ${formatCurrency(installments.installment)}` : copy.emptyValue}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="text-sm text-neutral-200">{copy.lastInstallment}</dt>
            <dd className="mt-1 break-words font-semibold text-white">
              {installments ? formatCurrency(installments.lastInstallment) : copy.emptyValue}
            </dd>
          </div>
        </dl>
      </div>
      <p className="text-sm leading-relaxed text-neutral-200/90">
        {copy.calculationNote}
      </p>
    </div>
  );
}
