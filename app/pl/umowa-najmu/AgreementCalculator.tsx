"use client";
import { useState } from "react";
import { publicAmount, publicCurrency } from "../public-money";
import { agreementIllustration, parseAgreementRent } from "./agreement-money";
import type { agreementCopy, AgreementLocale } from "./agreement-copy";

export function AgreementCalculator({ locale, copy }: { locale: AgreementLocale; copy: (typeof agreementCopy)[AgreementLocale]["calculator"] }) {
  const [rent, setRent] = useState("4800");
  const [personalised, setPersonalised] = useState(false);
  const parsed = parseAgreementRent(rent);
  const result = parsed !== null && parsed >= 100 ? agreementIllustration(parsed) : null;
  const slider = Math.min(15000, Math.max(1000, Math.round((parsed ?? 0) / 100)));
  const currency = (amount: number) => locale === "en" ? `PLN\u00a0${publicAmount(amount * 100)}` : publicCurrency(amount * 100);
  const large = result !== null && currency(result.total).length > 13;
  const update = (value: string) => { setRent(value); setPersonalised(true); };
  return <section id={locale === "en" ? "calculator" : "kalkulator"} tabIndex={-1} aria-labelledby="agreement-calculator-title" className="scroll-mt-24 space-y-4 sm:space-y-5">
    <h2 id="agreement-calculator-title" className="font-serif text-3xl leading-tight text-white sm:text-4xl">{copy.heading}</h2>
    <p className="max-w-3xl leading-relaxed text-neutral-200/90">{copy.intro}</p>
    <div className="grid min-w-0 gap-4 rounded-3xl bg-[#123746] p-4 ring-1 ring-white/10 sm:p-8 lg:grid-cols-2 lg:gap-6">
      <div className="min-w-0 space-y-5">
        <div><label htmlFor="agreement-rent" className="block font-semibold text-white">{copy.label}</label>
          <p id="agreement-rent-help" className="mt-1 text-sm leading-relaxed text-neutral-200/90">{copy.helper}</p>
          <div className="mt-3 flex min-w-0 items-center gap-2 sm:gap-3">
            <input id="agreement-rent" type="text" inputMode="decimal" autoComplete="off" spellCheck={false} value={rent} onChange={event => update(event.currentTarget.value)} onInput={() => setPersonalised(true)} onPaste={() => setPersonalised(true)} aria-invalid={parsed === null} aria-describedby={parsed === null ? "agreement-rent-help agreement-rent-error" : "agreement-rent-help"} className="min-w-0 w-full rounded-xl bg-[#0A2530] px-3 py-3 text-base tabular-nums text-white ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-amber-300 sm:text-xl"/>
            <span className="shrink-0 text-sm font-semibold text-neutral-200" aria-hidden="true">{locale === "en" ? "PLN" : "zł"}</span>
          </div>
          {parsed === null && <p role="alert" id="agreement-rent-error" className="mt-2 text-sm text-amber-200">{copy.invalid}</p>}
        </div>
        <div><label htmlFor="agreement-slider" className="sr-only">{copy.sliderLabel}</label>
          <input id="agreement-slider" type="range" min={1000} max={15000} step={1} value={slider} onChange={event => update(event.currentTarget.value)} onPointerDown={() => setPersonalised(true)} onKeyDown={event => { if (["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End","PageUp","PageDown"].includes(event.key)) setPersonalised(true); }} aria-valuetext={currency(slider)} aria-describedby="agreement-slider-hint" className="h-7 w-full cursor-pointer accent-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"/>
          <div className="flex flex-wrap justify-between gap-x-3 text-sm text-neutral-200"><span>{currency(1000)}</span><span>{currency(15000)}</span></div>
          <p id="agreement-slider-hint" className="mt-3 text-sm leading-relaxed text-neutral-200/90">{copy.sliderHint}</p>
        </div>
        <p className="text-sm font-semibold text-amber-100">{copy.formula}</p>
      </div>
      <div className="min-w-0 space-y-4 rounded-2xl bg-[#0A2530] p-4 ring-1 ring-amber-200/25 sm:p-6">
        <div aria-live="polite" aria-atomic="true" className="space-y-2">
          <p data-agreement-state className="text-sm leading-relaxed text-neutral-200/90">{personalised ? copy.personalised : copy.initial}</p>
          <p className="font-semibold text-white">{copy.resultLabel}</p>
          {result ? <>
            <p data-agreement-total className={`min-w-0 font-serif leading-tight text-amber-300 ${large ? "text-lg sm:text-2xl" : "text-3xl sm:text-4xl"}`}><span className="inline-block whitespace-nowrap tabular-nums">{currency(result.total)}</span></p>
            <p className="text-sm font-semibold text-white">{copy.vat}</p>
            <div className={`grid gap-3 pt-2 ${large ? "" : "sm:grid-cols-2"}`}>
              {([[copy.first, result.first, "first"], [copy.second, result.second, "second"]] as const).map(([label, amount, key]) => <div key={key} className="min-w-0 rounded-xl bg-[#123746] p-3 ring-1 ring-white/10"><p className="text-sm leading-snug text-neutral-200">{label}</p><p data-agreement-payment={key} className={`mt-2 font-semibold whitespace-nowrap tabular-nums text-amber-100 ${large ? "text-base" : "text-xl"}`}>{currency(amount)}</p></div>)}
            </div>
          </> : <p data-agreement-total className="text-base text-amber-200">{copy.neutral}</p>}
        </div>
        <a href={locale === "en" ? "#contact" : "#kontakt"} className="inline-flex min-h-11 w-full items-center justify-center rounded-2xl bg-amber-400 px-4 py-3 text-center text-sm font-semibold text-[#0C2D3A] hover:bg-amber-300 sm:w-fit">{copy.cta}</a>
      </div>
    </div>
  </section>;
}
