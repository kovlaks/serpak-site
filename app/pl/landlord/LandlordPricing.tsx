"use client";

import { createContext, useContext, useRef, useState, type ReactNode, type RefObject } from "react";
import { HomeSplitCalculator, useHomepageCommission } from "../HomeSplitCalculator";
import { detailAmount } from "../detail-commission-money";
import { refinementCopy } from "./landlord-refinement-copy";
import { landlordCopy } from "./landlord-copy";

type Locale = keyof typeof refinementCopy;
type PricingState = Omit<ReturnType<typeof useHomepageCommission>, "setCommission"> & {
  setCommission: (amount: number) => void;
  personalised: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
};
const LandlordPricingContext = createContext<PricingState | null>(null);

export function LandlordPricingProvider({ children }: { children: ReactNode }) {
  const { commission, installment, setCommission } = useHomepageCommission();
  const [personalised, setPersonalised] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function acceptAmount(amount: number) {
    // The existing calculator calls this only for an accepted input or slider value.
    setCommission(amount);
    setPersonalised(true);
  }

  return (
    <LandlordPricingContext.Provider value={{ commission, installment, setCommission: acceptAmount, personalised, inputRef }}>
      {children}
    </LandlordPricingContext.Provider>
  );
}

function useLandlordPricing() {
  const context = useContext(LandlordPricingContext);
  if (!context) throw new Error("Landlord pricing requires its page provider");
  return context;
}

export function LandlordCommissionCalculator({ locale }: { locale: Locale }) {
  const { commission, installment, setCommission, inputRef } = useLandlordPricing();
  const text = refinementCopy[locale].pricing;
  return <HomeSplitCalculator locale={locale} commission={commission} installment={installment} setCommission={setCommission} landlord={{ ...text, payment: landlordCopy[locale].pricing.payment, inputRef }} />;
}

export function LandlordAssistancePrice({ locale }: { locale: Locale }) {
  const { commission, personalised, inputRef } = useLandlordPricing();
  const text = refinementCopy[locale].assistance;
  // The accepted base rent is a whole number of zł; 5% is exactly five grosze per zł.
  const monthly = detailAmount(commission * 5, locale);
  const rent = detailAmount(commission * 100, locale);
  const supportingText = (personalised ? text.personalisedText : text.defaultText).replace("{rent}", rent);

  return (
    <div className="mt-3 space-y-2" aria-label={text.rate}>
      <p className="text-sm text-neutral-200">{text.subscription}</p>
      <p className="text-sm font-semibold text-neutral-200">{text.rate}</p>
      <div aria-live="polite" aria-atomic="true">
        <p className="font-serif text-3xl leading-tight tabular-nums text-amber-300 sm:text-4xl" data-landlord-assistance-price>{locale === "en" ? "PLN " : ""}{monthly}{" "}{text.period}</p>
        <p className="mt-1 text-sm leading-relaxed text-neutral-200" data-landlord-assistance-example>{supportingText}</p>
      </div>
      <a
        href="#home-split-rent"
        className="inline-block text-sm font-semibold text-amber-100 underline decoration-amber-200/60 underline-offset-4 hover:text-white"
        onClick={(event) => {
          const input = inputRef.current;
          if (!input) return;
          event.preventDefault();
          input.focus({ preventScroll: true });
          input.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
        }}
      >{text.changeAmount}</a>
    </div>
  );
}
