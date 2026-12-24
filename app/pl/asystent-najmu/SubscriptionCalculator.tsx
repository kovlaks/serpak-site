"use client";

import { useState } from "react";
import { publicAmount, publicAssistance, publicCurrency } from "../public-money";
import type { assistanceCopy, AssistanceLocale } from "./assistance-copy";

type CalculatorCopy = Pick<(typeof assistanceCopy)[AssistanceLocale], "calculator" | "optional" | "cancellation">;

const sliderMin = 1000;
const sliderMax = 15000;

// Preserve the existing Assistance parser, including decimal separators,
// sub-slider values and the safe integer limit in grosze.
function parseGrosze(value: string) {
  const parts = value.match(/^(\d*)(?:[.,](\d{1,2}))?$/);
  if (!parts || value === "") return null;

  const grosze = Number(parts[1] + (parts[2] ?? "").padEnd(2, "0"));
  return Number.isSafeInteger(grosze) ? grosze : null;
}

export default function SubscriptionCalculator({ locale, text }: { locale: AssistanceLocale; text: CalculatorCopy }) {
  const { calculator: copy, optional, cancellation } = text;
  const [rent, setRent] = useState("4800");
  const [personalised, setPersonalised] = useState(false);
  const rentGrosze = parseGrosze(rent);
  const fee = rentGrosze === null ? null : publicAssistance(rentGrosze);
  const sliderValue = Math.min(sliderMax, Math.max(sliderMin, Math.round((rentGrosze ?? 0) / 100)));
  const calculatorId = locale === "en" ? "calculator" : "kalkulator";
  const contactId = locale === "en" ? "contact" : "kontakt";
  const amount = fee === null ? null : publicAmount(fee);
  // Keep the entire largest supported amount on a readable line even at 320px.
  const large = amount !== null && amount.length > 10;
  const period = locale === "pl" ? "miesięcznie" : locale === "ru" ? "в месяц" : "per month";

  function updateRent(value: string) {
    setRent(value);
    setPersonalised(true);
  }

  return (
    <section id={calculatorId} tabIndex={-1} aria-labelledby="assistance-calculator-title" className="scroll-mt-24 space-y-4 sm:space-y-5">
      <h2 id="assistance-calculator-title" className="font-serif text-3xl leading-tight text-white sm:text-4xl">{copy.heading}</h2>
      <p className="max-w-3xl leading-relaxed text-neutral-200/90">{copy.intro}</p>
      <div className="grid min-w-0 gap-4 rounded-3xl bg-[#123746] p-4 ring-1 ring-white/10 sm:p-8 lg:grid-cols-2 lg:gap-6">
        <div className="min-w-0 space-y-5">
          <div>
            <label htmlFor="asystent-najmu-rent" className="block font-semibold text-white">{copy.label}</label>
            <p id="assistance-rent-help" className="mt-1 text-sm leading-relaxed text-neutral-200/90">{copy.helper}</p>
            <div className="mt-3 flex min-w-0 items-center gap-2 sm:gap-3">
              <input
                id="asystent-najmu-rent"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                spellCheck={false}
                value={rent}
                onChange={event => updateRent(event.currentTarget.value)}
                onInput={() => setPersonalised(true)}
                onPaste={() => setPersonalised(true)}
                aria-invalid={rentGrosze === null}
                aria-describedby={rentGrosze === null ? "assistance-rent-help asystent-najmu-rent-error" : "assistance-rent-help"}
                className="min-w-0 w-full rounded-xl bg-[#0A2530] px-3 py-3 text-base tabular-nums text-white ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-amber-300 sm:text-xl"
              />
              <span className="shrink-0 text-sm font-semibold text-neutral-200" aria-hidden="true">zł</span>
            </div>
            {rentGrosze === null && <p role="alert" id="asystent-najmu-rent-error" className="mt-2 text-sm text-amber-200">{copy.invalid}</p>}
          </div>
          <div>
            <label htmlFor="asystent-najmu-rent-slider" className="sr-only">{copy.sliderLabel}</label>
            <input id="asystent-najmu-rent-slider" type="range" min={sliderMin} max={sliderMax} step={1} value={sliderValue}
              onChange={event => updateRent(event.currentTarget.value)}
              onPointerDown={() => setPersonalised(true)}
              onKeyDown={event => { if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "PageUp", "PageDown"].includes(event.key)) setPersonalised(true); }}
              aria-valuetext={publicCurrency(sliderValue * 100)}
              aria-describedby="assistance-slider-hint"
              className="h-7 w-full cursor-pointer accent-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300" />
            <div className="flex flex-wrap justify-between gap-x-3 text-sm text-neutral-200">
              <span>{publicCurrency(sliderMin * 100)}</span><span>{publicCurrency(sliderMax * 100)}</span>
            </div>
            <p id="assistance-slider-hint" className="mt-3 text-sm leading-relaxed text-neutral-200/90">{copy.sliderHint}</p>
          </div>
          <p className="text-sm font-semibold text-amber-100">{copy.rate}: 5%</p>
        </div>
        <div className="min-w-0 space-y-4 rounded-2xl bg-[#0A2530] p-4 ring-1 ring-amber-200/25 sm:p-6">
          <div aria-live="polite" aria-atomic="true" className="space-y-2">
            <p data-assistance-state className="text-sm leading-relaxed text-neutral-200/90">{personalised ? copy.personalised : copy.initial}</p>
            {fee === null ? <p data-assistance-result className="font-serif text-2xl text-amber-300">-</p> :
              <>
                <p data-assistance-result className={`min-w-0 font-serif leading-tight text-amber-300 ${large ? "text-lg sm:text-2xl" : "text-3xl sm:text-4xl"}`}>
                  <span className="inline-block whitespace-nowrap tabular-nums">{locale === "en" ? `PLN\u00a0${amount}` : publicCurrency(fee)}</span>{fee > 0 && <>{" "}<span className="ml-1 inline-block text-base text-neutral-100">{period}</span></>}
                </p>
                {fee === 0 && <p className="text-sm leading-relaxed text-neutral-200/90">{copy.neutral}</p>}
              </>
            }
            <p className="text-sm font-semibold text-white">{copy.vat}</p>
          </div>
          <p className="border-t border-white/10 pt-3 text-sm leading-relaxed text-neutral-200/90">{optional}</p>
          <p className="text-sm leading-relaxed text-neutral-200/90">{cancellation}</p>
          <a href={`#${contactId}`} className="inline-flex min-h-11 w-full items-center justify-center rounded-2xl bg-amber-400 px-4 py-3 text-center text-sm font-semibold text-[#0C2D3A] hover:bg-amber-300 sm:w-fit">{copy.cta}</a>
        </div>
      </div>
    </section>
  );
}
