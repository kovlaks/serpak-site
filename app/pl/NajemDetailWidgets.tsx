"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { detailCopy } from "./detail-commission-copy";
import { detailAmount, detailSchedule, detailInstallmentCount } from "./detail-commission-money";
import { HomeSplitCalculator } from "./HomeSplitCalculator";
import { DiscountCalculator } from "./HomeTenantDiscount";

type Locale = keyof typeof detailCopy;
type Context = {
  total: number;
  setTotal: (grosze: number) => void;
  locale: Locale;
};

const DetailCommission = createContext<Context | null>(null);
const widgetTheme = "[--home-background:#0c2d3a] [--home-deep:#0a2530] [--home-panel:#123746] [--home-border:rgb(255_255_255_/_10%)] [--home-focus:#fcd34d]";

export function NajemDetailProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const [total, setTotal] = useState(480_000);
  return <DetailCommission.Provider value={{ total, setTotal, locale }}>{children}</DetailCommission.Provider>;
}

function useDetailCommission() {
  const context = useContext(DetailCommission);
  if (!context) throw new Error("Missing NajemDetailProvider");
  return context;
}

export function NajemDetailPayment({ wholeZlotySummary = false }: { wholeZlotySummary?: boolean }) {
  const { total, setTotal, locale } = useDetailCommission();
  const schedule = detailSchedule(total);
  return (
    <div className={widgetTheme} data-najem-payment>
      <HomeSplitCalculator locale={locale} commission={total / 100} installment={schedule[0] / 100}
        wholeZlotySummary={wholeZlotySummary}
        detailLastInstallment={schedule[detailInstallmentCount - 1] / 100}
        setCommission={value => setTotal(Math.round(value * 100))} />
    </div>
  );
}

export function NajemDetailDiscount({ previousPlan }: { previousPlan: "solo" | "split" }) {
  const { total, locale } = useDetailCommission();
  const schedule = detailSchedule(total);
  return (
    <div data-najem-discount className={`min-w-0 rounded-3xl bg-[#123746] p-5 ring-1 ring-white/10 sm:p-8 ${widgetTheme}`}>
      <h3 className="font-serif text-2xl text-white">{detailCopy[locale].title}</h3>
      <DiscountCalculator totalMonths={detailInstallmentCount} monthlyInstallment={schedule[0]}
        detail={{ locale, schedule, previousPlan }}
        formatCurrency={grosze => `${detailAmount(grosze, locale)}\u00a0zł`} />
    </div>
  );
}
