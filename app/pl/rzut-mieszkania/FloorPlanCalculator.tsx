"use client";
import { useState } from "react";
import { DEFAULT_AREA, bracketLabel, floorPlanBrackets, floorPlanQuote, formatPrice, type FloorPlanLocale } from "./floor-plan-pricing";
import type { floorPlanCopy } from "./floor-plan-copy";

type Copy = (typeof floorPlanCopy)[FloorPlanLocale]["calculator"];
const button = "inline-flex min-h-11 items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-center text-sm font-semibold text-[#0C2D3A] hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300";

export function FloorPlanCalculator({ locale, copy }: { locale: FloorPlanLocale; copy: Copy }) {
  const [area, setArea] = useState(DEFAULT_AREA);
  const [personalised, setPersonalised] = useState(false);
  const quote = floorPlanQuote(area);
  const slider = quote.kind === "invalid" ? 1 : Math.min(300, Math.max(1, Math.round(quote.hundredths / 100)));
  const unit = locale === "ru" ? "м²" : "m²";
  const price = (amount: number) => formatPrice(amount, locale);
  const update = (value: string) => { setArea(value); setPersonalised(true); };
  return <section id={locale === "en" ? "calculator" : "kalkulator"} tabIndex={-1} aria-labelledby="floor-plan-calculator-title" className="scroll-mt-24 space-y-4 sm:space-y-5 lg:col-span-2">
    <h2 id="floor-plan-calculator-title" className="font-serif text-3xl leading-tight text-white sm:text-4xl">{copy.heading}</h2>
    <p className="max-w-3xl leading-relaxed text-neutral-200/90">{copy.intro}</p>
    <div className="grid min-w-0 gap-4 rounded-3xl bg-[#123746] p-4 ring-1 ring-white/10 sm:p-8 lg:grid-cols-2 lg:gap-6">
      <div className="min-w-0 space-y-5">
        <div><label htmlFor="floor-plan-area" className="block font-semibold text-white">{copy.label}</label>
          <p id="floor-plan-area-help" className="mt-1 text-sm leading-relaxed text-neutral-200/90">{copy.helper}</p>
          <div className="mt-3 flex min-w-0 items-center gap-2 sm:gap-3">
            <input id="floor-plan-area" type="text" inputMode="decimal" autoComplete="off" spellCheck={false} value={area} onChange={event => update(event.currentTarget.value)} onInput={() => setPersonalised(true)} onPaste={() => setPersonalised(true)} aria-invalid={quote.kind === "invalid"} aria-describedby={quote.kind === "invalid" ? "floor-plan-area-help floor-plan-area-error" : "floor-plan-area-help"} className="min-w-0 w-full rounded-xl bg-[#0A2530] px-3 py-3 text-base tabular-nums text-white ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-amber-300 sm:text-xl"/>
            <span className="shrink-0 text-sm font-semibold text-neutral-200" aria-hidden="true">{unit}</span>
          </div>
          {quote.kind === "invalid" && <p role="alert" id="floor-plan-area-error" className="mt-2 text-sm text-amber-200">{copy.invalid}</p>}
        </div>
        <div><label htmlFor="floor-plan-slider" className="sr-only">{copy.sliderLabel}</label>
          <input id="floor-plan-slider" type="range" min={1} max={300} step={1} value={slider} onChange={event => update(event.currentTarget.value)} onPointerUp={event => update(event.currentTarget.value)} onKeyUp={event => { if (["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End","PageUp","PageDown"].includes(event.key)) update(event.currentTarget.value); }} aria-valuetext={`${slider} ${unit}`} aria-describedby="floor-plan-slider-hint" className="h-7 w-full cursor-pointer accent-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"/>
          <div className="flex flex-wrap justify-between gap-x-3 text-sm text-neutral-200"><span>1 {unit}</span><span>300 {unit}</span></div>
          <p id="floor-plan-slider-hint" className="mt-3 text-sm leading-relaxed text-neutral-200/90">{copy.sliderHint}</p>
        </div>
        <div className="space-y-2 text-sm leading-relaxed text-neutral-200/90"><p>{copy.floors}</p><p>{copy.areaRule}</p></div>
      </div>
      <div className="min-w-0 space-y-4 rounded-2xl bg-[#0A2530] p-4 ring-1 ring-amber-200/25 sm:p-6">
        <div aria-live="polite" aria-atomic="true" className="space-y-2">
          <p data-floor-plan-state className="text-sm leading-relaxed text-neutral-200/90">{personalised ? copy.personalised : copy.initial}</p>
          {quote.kind === "standard" ? <>
            <p data-floor-plan-bracket className="text-sm text-amber-100">{bracketLabel(quote.index, locale)}</p>
            <p className="font-semibold text-white">{copy.total}</p>
            <p data-floor-plan-total className="font-serif text-4xl leading-tight text-amber-300"><span className="whitespace-nowrap tabular-nums">{price(quote.total)}</span></p>
            <div className="grid gap-3 pt-2 sm:grid-cols-2">
              {([[copy.advance, quote.advance, "advance"], [copy.remaining, quote.remaining, "remaining"]] as const).map(([label, amount, key]) => <div key={key} className="min-w-0 rounded-xl bg-[#123746] p-3 ring-1 ring-white/10"><p className="text-sm leading-snug text-neutral-200">{label}</p><p data-floor-plan-payment={key} className="mt-2 font-semibold whitespace-nowrap tabular-nums text-xl text-amber-100">{price(amount)}</p></div>)}
            </div>
          </> : quote.kind === "individual" ? <><p data-floor-plan-quote className="font-serif text-3xl text-amber-300">{copy.individual}</p><p className="text-sm leading-relaxed text-neutral-200">{copy.individualExplanation}</p></> : <p data-floor-plan-invalid className="text-base text-amber-200">{copy.neutral}</p>}
        </div>
        <p className="text-sm font-semibold text-white">{copy.vat}</p>
        <p className="text-sm leading-relaxed text-neutral-200">{copy.included}</p>
        <p className="text-sm leading-relaxed text-neutral-200">{copy.outside}</p>
        <a href={locale === "en" ? "#contact" : "#kontakt"} className={button}>{copy.cta}</a>
      </div>
    </div>
    <div className="space-y-3 rounded-2xl bg-[#123746] p-5 leading-relaxed text-neutral-200/90 ring-1 ring-white/10 sm:p-6"><p>{copy.paymentTerms}</p><p className="font-medium text-white">{copy.refund}</p></div>
    <details className="rounded-2xl bg-[#123746] p-4 ring-1 ring-white/10 sm:p-6">
      <summary className="min-h-11 cursor-pointer py-3 font-semibold text-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300">{copy.priceTable}</summary>
      <table className="w-full border-separate border-spacing-0 text-left text-sm sm:text-base">
        <caption className="mb-3 text-left text-sm leading-relaxed text-neutral-200">{copy.tableCaption}</caption>
        <thead><tr><th scope="col" className="border-b border-white/20 py-2 pr-3 text-white">{copy.label}</th><th scope="col" className="border-b border-white/20 py-2 text-white">{copy.priceColumn}</th></tr></thead>
        <tbody>
          {floorPlanBrackets.map((bracket,i)=><tr key={bracket.upper}><th scope="row" className="border-b border-white/10 py-3 pr-3 font-normal text-neutral-200">{bracketLabel(i,locale)}</th><td className="border-b border-white/10 py-3 font-semibold text-amber-100"><span className="whitespace-nowrap">{price(bracket.price)}</span></td></tr>)}
          <tr><th scope="row" className="py-3 pr-3 font-normal text-neutral-200">{bracketLabel(floorPlanBrackets.length,locale)}</th><td className="py-3 font-semibold text-amber-100">{copy.individual}</td></tr>
        </tbody>
      </table>
    </details>
  </section>;
}
