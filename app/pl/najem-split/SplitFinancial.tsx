"use client";

import { createContext, useContext, useRef, useState, type ReactNode, type RefObject } from "react";
import { HomeSplitCalculator } from "../HomeSplitCalculator";
import { DiscountCalculator } from "../HomeTenantDiscount";
import { NajemDetailProvider, useDetailCommission } from "../NajemDetailWidgets";
import { detailSchedule, detailInstallmentCount } from "../detail-commission-money";
import { formatPublicSchedule, publicAmount, publicAssistance, publicCurrency, publicSchedule, roundPublicGrosze } from "../public-money";
import { detailCopy } from "../detail-commission-copy";
import { LandlordDetails } from "../landlord/LandlordDisclosures";

const copy = {
  pl: {
    title: "Dostosuj obliczenia do swojego mieszkania",
    intro: "Podaj przewidywany miesięczny czynsz najmu, a automatycznie obliczymy wysokość prowizji, miesięcznych rat i możliwego rabatu przy ponownym wynajmie.",
    inputLabel: "Miesięczny bazowy czynsz najmu",
    sliderLabel: "Miesięczny bazowy czynsz najmu (suwak)",
    helper: "Bez opłat administracyjnych, mediów i innych dodatkowych kosztów.",
    example: "Przykład dla czynszu najmu {rent}.",
    entered: "Przy podanym czynszu najmu {rent}.",
    compare: "Jedna usługa. Dwa sposoby płatności.",
    solo: "Najem Solo",
    soloPeriod: "Jedna płatność",
    split: "Najem Split",
    splitPeriod: "12 miesięcznych rat bez odsetek",
    total: "Całkowita prowizja (VAT w cenie)",
    single: "Pierwsza i jedyna płatność",
    first: "Pierwsza rata",
    remaining: "Pozostała prowizja",
    same: "Ten sam zakres pośrednictwa, standard wsparcia i warunki rabatu przy ponownym wynajmie w obu modelach. Prowizję płaci właściciel. Najemca płaci 0 zł prowizji.",
    benefit: "W modelu Najem Split pierwsza płatność jest niższa o {difference}. Pozostałą część prowizji opłacasz zgodnie z harmonogramem.",
    neutral: "Przykład obliczeniowy. Warunki rzeczywistej usługi określa umowa.",
    schedule: "Pokaż wszystkie 12 rat",
    collapse: "Zwiń harmonogram",
    instalment: "Rata",
    changeRent: "Zmień kwotę czynszu",
    assistancePeriod: "miesięcznie",
    discountInstruction: "Wybierz numer ostatniej raty z poprzedniego harmonogramu, której termin upłynął przed przekazaniem mieszkania nowemu najemcy.",
    discountMonth: "Rata",
    discountMonths: "Raty",
    discountPast: "Terminy przed przekazaniem",
    discountHandover: "Przekazanie mieszkania po terminie tej raty",
    discountFuture: "Przyszłe raty uwzględnione w rabacie",
    discountStandard: "Nowa standardowa prowizja (VAT w cenie)",
  },
  ru: {
    title: "Настройте расчёты под свою квартиру",
    intro: "Укажите предполагаемую стоимость аренды, и мы автоматически рассчитаем размер комиссии, ежемесячных платежей и возможной скидки при повторной сдаче квартиры.",
    inputLabel: "Базовая арендная плата в месяц",
    sliderLabel: "Базовая арендная плата в месяц (ползунок)",
    helper: "Без административных, коммунальных и других дополнительных платежей.",
    example: "Пример для базовой аренды {rent}.",
    entered: "При указанной базовой аренде {rent}.",
    compare: "Одна услуга. Два способа оплаты.",
    solo: "Тариф Solo",
    soloPeriod: "Один платёж",
    split: "Тариф Split",
    splitPeriod: "12 ежемесячных платежей без процентов",
    total: "Общая комиссия (с НДС)",
    single: "Первый и единственный платёж",
    first: "Первый платёж",
    remaining: "Оставшаяся комиссия",
    same: "Оба тарифа включают одинаковый объём услуг, стандарт поддержки и условия получения скидки при повторной сдаче. Комиссию оплачивает собственник. Для арендатора комиссия составляет 0 zł.",
    benefit: "При выборе Split ваш первый платёж будет меньше на {difference}. Остальную часть комиссии вы оплачиваете по согласованному графику.",
    neutral: "Пример расчёта. Фактические условия услуги определяются договором.",
    schedule: "Показать все 12 платежей",
    collapse: "Свернуть график",
    instalment: "Платёж",
    changeRent: "Изменить сумму аренды",
    assistancePeriod: "в месяц",
    discountInstruction: "Выберите номер последнего платежа по первоначальному графику, срок которого наступил до передачи квартиры новому арендатору.",
    discountMonth: "Платёж",
    discountMonths: "Платежи",
    discountPast: "Сроки до передачи квартиры",
    discountHandover: "Передача квартиры после срока этого платежа",
    discountFuture: "Будущие платежи, учитываемые в скидке",
    discountStandard: "Новая стандартная комиссия (с НДС)",
  },
  en: {
    title: "Personalise Your Calculations",
    intro: "Enter your expected monthly base rent to calculate the commission, monthly instalments and potential reletting discount.",
    inputLabel: "Monthly Base Rent",
    sliderLabel: "Monthly Base Rent (slider)",
    helper: "Excluding administrative charges, utilities and other additional costs.",
    example: "Example based on monthly base rent of {rent}.",
    entered: "Based on your monthly base rent of {rent}.",
    compare: "One Service. Two Payment Options.",
    solo: "Solo Plan",
    soloPeriod: "One payment",
    split: "Split Plan",
    splitPeriod: "12 interest-free monthly instalments",
    total: "Total commission (including VAT)",
    single: "First and only payment",
    first: "First instalment",
    remaining: "Remaining commission",
    same: "Both plans include the same brokerage services, standard of support and reletting discount terms. The landlord pays the commission. Tenants pay no agency commission.",
    benefit: "With Split, your first payment is {difference} lower. You pay the rest of the commission according to the agreed schedule.",
    neutral: "Calculation illustration only. The actual service terms are set out in the agreement.",
    schedule: "View All 12 Instalments",
    collapse: "Hide Payment Schedule",
    instalment: "Instalment",
    changeRent: "Change Rental Amount",
    assistancePeriod: "per month",
    discountInstruction: "Select the last instalment under the original schedule that fell due before the apartment was handed over to the new tenant.",
    discountMonth: "Instalment",
    discountMonths: "Instalments",
    discountPast: "Due dates before handover",
    discountHandover: "Handover after this instalment fell due",
    discountFuture: "Future instalments counted towards the discount",
    discountStandard: "Standard new commission (including VAT)",
  },
};

type Locale = keyof typeof copy;

type PresentationState = {
  personalised: boolean;
  markPersonalised: () => void;
  inputRef: RefObject<HTMLInputElement | null>;
};
const SplitPresentationContext = createContext<PresentationState | null>(null);
const theme = "[--home-background:#0c2d3a] [--home-deep:#0a2530] [--home-panel:#123746] [--home-border:rgb(255_255_255_/_10%)] [--home-focus:#fcd34d]";
const panel = "min-w-0 rounded-3xl bg-[#123746] p-4 ring-1 ring-white/10 sm:p-6";
const linkClass = "inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-amber-100 underline decoration-amber-200/60 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200";

export function SplitFinancialProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  // The detailed calculator's original provider owns the single accepted rent in grosze.
  const [personalised, setPersonalised] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <NajemDetailProvider locale={locale}>
      <SplitPresentationContext.Provider value={{ personalised, markPersonalised: () => setPersonalised(true), inputRef }}>
        {children}
      </SplitPresentationContext.Provider>
    </NajemDetailProvider>
  );
}

function useSplitFinancial() {
  const detail = useDetailCommission();
  const presentation = useContext(SplitPresentationContext);
  if (!presentation) throw new Error("Missing SplitFinancialProvider");
  const text = copy[detail.locale];
  const formatCurrency = publicCurrency;
  const rentLabel = (presentation.personalised ? text.entered : text.example).replace("{rent}", formatCurrency(detail.total));
  return { ...detail, ...presentation, text, rentLabel, formatCurrency };
}

function ChangeRentLink() {
  const { text, inputRef } = useSplitFinancial();
  return (
    <a href="#home-split-rent" className={linkClass} onClick={(event) => {
      const input = inputRef.current;
      if (!input) return;
      event.preventDefault();
      input.focus({ preventScroll: true });
      input.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }}>{text.changeRent}</a>
  );
}

export function SplitCommission() {
  const { total, setTotal, locale, inputRef, markPersonalised, text, rentLabel, formatCurrency } = useSplitFinancial();
  const preciseSchedule = detailSchedule(total);
  const schedule = publicSchedule(total);
  const displayedTotal = roundPublicGrosze(total);
  const first = schedule[0];
  const deferred = displayedTotal - first;
  const summary = `${formatPublicSchedule(schedule)} = ${formatCurrency(displayedTotal)}`;

  return (
    <section id={locale === "en" ? "calculator" : "kalkulator"} tabIndex={-1} aria-labelledby="split-calculator-title" className={`scroll-mt-24 space-y-4 sm:space-y-5 ${theme}`}>
      <h2 id="split-calculator-title" className="font-serif text-3xl leading-tight text-white sm:text-4xl">{text.title}</h2>
      <p className="max-w-3xl leading-relaxed text-neutral-200">{text.intro}</p>
      <div className={panel} data-najem-payment>
        <HomeSplitCalculator
          locale={locale}
          commission={total / 100}
          installment={preciseSchedule[0] / 100}
          detailLastInstallment={preciseSchedule[preciseSchedule.length - 1] / 100}
          setCommission={value => {
            setTotal(Math.round(value * 100));
            markPersonalised();
          }}
          split={{ inputLabel: text.inputLabel, sliderLabel: text.sliderLabel, helper: text.helper, inputRef }}
        />
        <p data-split-rent-label className="mt-4 text-sm leading-relaxed text-neutral-200" aria-live="polite">{rentLabel}</p>

        <h3 className="mt-3 font-serif text-2xl leading-tight text-white sm:text-3xl">{text.compare}</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-2" aria-live="polite" aria-atomic="true">
          <article data-split-plan="solo" className="min-w-0 rounded-2xl bg-[#0A2530] p-4 ring-1 ring-white/10">
            <h4 className="text-sm font-bold text-white"><a className="underline decoration-amber-200/60 underline-offset-4 hover:text-amber-100" href={`/${locale}/najem-solo`}>{text.solo}</a></h4>
            <p className="text-sm text-neutral-200">{text.soloPeriod}</p>
            <dl className="mt-3 space-y-2 text-sm text-neutral-200">
              <div><dt>{text.single}</dt><dd data-split-solo-first className="font-serif text-3xl leading-tight tabular-nums text-amber-200 [overflow-wrap:anywhere] sm:text-4xl">{formatCurrency(displayedTotal)}</dd></div>
              <div className="flex flex-wrap justify-between gap-1 border-t border-white/10 pt-2"><dt>{text.total}</dt><dd data-split-solo-total className="font-semibold text-white">{formatCurrency(displayedTotal)}</dd></div>
              <div className="flex flex-wrap justify-between gap-1"><dt>{text.remaining}</dt><dd data-split-solo-remaining className="font-semibold text-white">{formatCurrency(0)}</dd></div>
            </dl>
          </article>
          <article data-split-plan="split" className="min-w-0 rounded-2xl bg-[#0A2530] p-4 ring-1 ring-amber-200/40">
            <h4 className="text-sm font-bold text-white">{text.split}</h4>
            <p className="text-sm font-semibold text-amber-100">{text.splitPeriod}</p>
            <dl className="mt-3 space-y-2 text-sm text-neutral-200">
              <div><dt>{text.first}</dt><dd data-split-first className="font-serif text-3xl leading-tight tabular-nums text-amber-200 [overflow-wrap:anywhere] sm:text-4xl">{formatCurrency(first)}</dd></div>
              <div className="flex flex-wrap justify-between gap-1 border-t border-white/10 pt-2"><dt>{text.total}</dt><dd data-split-total className="font-semibold text-white">{formatCurrency(displayedTotal)}</dd></div>
              <div className="flex flex-wrap justify-between gap-1"><dt>{text.remaining}</dt><dd data-split-remaining className="font-semibold text-white">{formatCurrency(deferred)}</dd></div>
            </dl>
          </article>
        </div>

        <p data-split-benefit className="mt-3 rounded-xl bg-amber-300/10 p-3 text-sm font-semibold leading-relaxed text-amber-100" aria-live="polite">
          {total < 1200 ? text.neutral : text.benefit.replace("{difference}", formatCurrency(deferred))}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-neutral-200">{text.same}</p>
        <p data-split-schedule-summary className="mt-4 text-lg font-semibold leading-relaxed tabular-nums text-amber-100 [overflow-wrap:anywhere]" aria-live="polite">{summary}</p>

        <LandlordDetails label={text.schedule} closeLabel={text.collapse}>
          <ol className="grid gap-2 sm:grid-cols-3 lg:grid-cols-4" aria-label={text.schedule}>
            {schedule.map((value, index) => (
              <li key={index} data-split-instalment className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-2 gap-y-1 rounded-xl bg-[#0A2530] px-3 py-2 text-sm text-neutral-200 ring-1 ring-white/10">
                <span>{text.instalment} {index + 1}</span>
                <strong className="tabular-nums text-white">{formatCurrency(value)}</strong>
              </li>
            ))}
          </ol>
        </LandlordDetails>
      </div>
    </section>
  );
}

export function SplitRelettingCalculator() {
  const { total, locale, text, rentLabel, formatCurrency } = useSplitFinancial();
  const schedule = detailSchedule(total);

  return (
    <div data-najem-discount className={`${panel} ${theme}`}>
      <h3 className="font-serif text-2xl leading-tight text-white">{detailCopy[locale].title}</h3>
      <p data-split-discount-rent className="mt-2 text-sm leading-relaxed text-neutral-200" aria-live="polite">{rentLabel}</p>
      <ChangeRentLink />
      <DiscountCalculator
        totalMonths={detailInstallmentCount}
        monthlyInstallment={schedule[0]}
        formatCurrency={formatCurrency}
        detail={{
          locale,
          schedule,
          previousPlan: "split",
          splitPresentation: {
            instruction: text.discountInstruction,
            month: text.discountMonth,
            months: text.discountMonths,
            past: text.discountPast,
            handover: text.discountHandover,
            future: text.discountFuture,
            standardCommission: text.discountStandard,
          },
        }}
      />
    </div>
  );
}

export function SplitAssistanceExample() {
  const { total, locale, text, rentLabel, formatCurrency } = useSplitFinancial();
  // Round the exact 5% public illustration to PLN, without changing billing.
  // Do not advertise a free subscription for zero/microscopic inputs.
  const monthly = publicAssistance(total);
  return (
    <div className="mt-3">
      <div aria-live="polite" aria-atomic="true">
        {total > 0 && (
          <>
            <p data-split-assistance-price className="font-serif text-3xl leading-tight tabular-nums text-amber-200 [overflow-wrap:anywhere] sm:text-4xl">
              {locale === "en" ? `PLN ${publicAmount(monthly)}` : formatCurrency(monthly)} {text.assistancePeriod}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-200">{monthly === 0 ? text.neutral : rentLabel}</p>
          </>
        )}
      </div>
      <ChangeRentLink />
    </div>
  );
}
