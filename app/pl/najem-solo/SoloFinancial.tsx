"use client";

import { createContext, useContext, useRef, useState, type ReactNode, type RefObject } from "react";
import { HomeSplitCalculator } from "../HomeSplitCalculator";
import { DiscountCalculator } from "../HomeTenantDiscount";
import { NajemDetailProvider, useDetailCommission } from "../NajemDetailWidgets";
import { detailSchedule, detailInstallmentCount } from "../detail-commission-money";
import { publicAmount, publicCurrency, publicSchedule, roundPublicGrosze, formatPublicSchedule, publicAssistance } from "../public-money";
import { LandlordDetails } from "../landlord/LandlordDisclosures";

const copy = {
  pl: {
    title: "Dostosuj obliczenia do swojego mieszkania",
    intro: "Podaj przewidywany bazowy czynsz najmu, aby porównać sposoby płatności i sprawdzić możliwy rabat przy ponownym wynajmie.",
    inputLabel: "Miesięczny bazowy czynsz najmu",
    sliderLabel: "Miesięczny bazowy czynsz najmu (suwak)",
    helper: "Bez opłat administracyjnych, mediów i innych dodatkowych kosztów.",
    example: "Przykład dla czynszu najmu {rent}.", entered: "Przy podanym czynszu najmu {rent}.",
    compare: "Jedna usługa. Wybierz sposób płatności.",
    solo: "Najem Solo", soloPeriod: "Jednorazowa płatność",
    split: "Najem Split", splitPeriod: "12 miesięcznych rat bez odsetek",
    total: "Łączna prowizja z VAT", single: "Jedna płatność", first: "Pierwsza rata",
    soloRemaining: "Pozostało do zapłaty po tej płatności", remaining: "Pozostała część prowizji",
    same: "Oba modele obejmują ten sam zakres pośrednictwa, tę samą standardową prowizję, wsparcie i warunki rabatu przy ponownym wynajmie. Prowizję płaci właściciel. Najemca płaci 0 zł prowizji.",
    neutral: "Przykład obliczeniowy. Warunki rzeczywistej usługi określa umowa.",
    schedule: "Pokaż harmonogram płatności", collapse: "Zwiń harmonogram", instalment: "Rata",
    explore: "Poznaj Najem Split", changeRent: "Zmień kwotę czynszu", assistancePeriod: "miesięcznie",
    discountTitle: "Oblicz możliwy rabat",
    discountInstruction: "Wybierz liczbę zakończonych umownych okresów na dzień faktycznego przekazania mieszkania nowemu najemcy.",
    discountMonth: "Okres", discountMonths: "Okresy", discountPast: "Zakończone okresy rozliczeniowe",
    discountHandover: "Przekazanie mieszkania po tym okresie", discountFuture: "Przyszłe umowne części uwzględniane w rabacie",
    discountStandard: "Nowa standardowa prowizja (VAT w cenie)",
    previousPaid: "Poprzednia prowizja Solo (w przykładzie opłacona w całości)", previousRemaining: "Pozostało do zapłaty z poprzedniej prowizji",
    educational: "Jeżeli poprzedni najemca wyprowadził się po ósmym okresie, ale mieszkanie zostało przekazane nowemu najemcy dopiero po dziewiątym, liczy się dziewiąty okres, a nie ósmy.",
  },
  ru: {
    title: "Настройте расчёты под свою квартиру",
    intro: "Укажите предполагаемую базовую арендную плату, чтобы сравнить способы оплаты и рассчитать возможную скидку при повторной сдаче.",
    inputLabel: "Базовая арендная плата в месяц", sliderLabel: "Базовая арендная плата в месяц (ползунок)",
    helper: "Без административных, коммунальных и других дополнительных платежей.",
    example: "Пример для базовой аренды {rent}.", entered: "При указанной базовой аренде {rent}.",
    compare: "Одна услуга. Выберите способ оплаты.",
    solo: "Тариф Solo", soloPeriod: "Единовременная оплата",
    split: "Тариф Split", splitPeriod: "12 ежемесячных платежей без процентов",
    total: "Общая комиссия с НДС", single: "Один платёж", first: "Первый платёж",
    soloRemaining: "Остаток после оплаты", remaining: "Оставшаяся часть комиссии",
    same: "Оба тарифа предусматривают одинаковый объём услуг, стандартную общую комиссию, поддержку и условия получения скидки при повторной сдаче. Комиссию оплачивает собственник. Для арендатора комиссия составляет 0 zł.",
    neutral: "Пример расчёта. Фактические условия услуги определяются договором.",
    schedule: "Показать график платежей", collapse: "Свернуть график", instalment: "Платёж",
    explore: "Подробнее о тарифе Split", changeRent: "Изменить сумму аренды", assistancePeriod: "в месяц",
    discountTitle: "Рассчитайте возможную скидку",
    discountInstruction: "Выберите количество завершённых условных периодов на дату фактической передачи квартиры новому арендатору.",
    discountMonth: "Период", discountMonths: "Периоды", discountPast: "Завершённые расчётные периоды",
    discountHandover: "Передача квартиры после этого периода", discountFuture: "Будущие условные части, учитываемые в скидке",
    discountStandard: "Новая стандартная комиссия (с НДС)",
    previousPaid: "Предыдущая комиссия Solo (в примере оплачена полностью)", previousRemaining: "Остаток по предыдущей комиссии",
    educational: "Если предыдущий арендатор съехал после восьмого периода, а квартира была передана новому арендатору после девятого, для расчёта важен девятый период, а не восьмой.",
  },
  en: {
    title: "Personalise Your Calculations",
    intro: "Enter your expected monthly base rent to compare payment options and estimate a potential reletting discount.",
    inputLabel: "Monthly Base Rent", sliderLabel: "Monthly Base Rent (slider)",
    helper: "Excluding administrative charges, utilities and other additional costs.",
    example: "Example based on monthly base rent of {rent}.", entered: "Based on your monthly base rent of {rent}.",
    compare: "One Service. Choose How to Pay.",
    solo: "Solo Plan", soloPeriod: "One-Off Payment",
    split: "Split Plan", splitPeriod: "12 Interest-Free Monthly Instalments",
    total: "Total Commission Including VAT", single: "Single Payment", first: "First Instalment",
    soloRemaining: "Remaining Commission After Payment", remaining: "Remaining Commission",
    same: "Both plans include the same brokerage services, standard total commission, support and reletting discount terms. The landlord pays the commission. Tenants pay no agency commission.",
    neutral: "Calculation illustration only. The actual service terms are set out in the agreement.",
    schedule: "Show Payment Schedule", collapse: "Hide Payment Schedule", instalment: "Instalment",
    explore: "Explore the Split Plan", changeRent: "Change Rental Amount", assistancePeriod: "per month",
    discountTitle: "Calculate a Potential Reletting Discount",
    discountInstruction: "Select the number of completed notional calculation periods on the actual handover date to the new tenant.",
    discountMonth: "Period", discountMonths: "Periods", discountPast: "Completed calculation periods",
    discountHandover: "Handover after this period", discountFuture: "Future notional portions counted towards the discount",
    discountStandard: "Standard new commission (including VAT)",
    previousPaid: "Previous Solo commission (assumed fully paid in this illustration)", previousRemaining: "Amount remaining on the previous commission",
    educational: "If the previous tenant moved out after period eight, but the apartment was handed over to the new tenant after period nine, the calculation uses period nine, not period eight.",
  },
};

type Locale = keyof typeof copy;

type PresentationState = {
  personalised: boolean;
  markPersonalised: () => void;
  inputRef: RefObject<HTMLInputElement | null>;
};
const SoloPresentationContext = createContext<PresentationState | null>(null);
const theme = "[--home-background:#0c2d3a] [--home-deep:#0a2530] [--home-panel:#123746] [--home-border:rgb(255_255_255_/_10%)] [--home-focus:#fcd34d]";
const panel = "min-w-0 rounded-3xl bg-[#123746] p-4 ring-1 ring-white/10 sm:p-6";
const linkClass = "inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-amber-100 underline decoration-amber-200/60 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200";

export function SoloFinancialProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  // The detailed calculator's original provider owns the single accepted rent in grosze.
  const [personalised, setPersonalised] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <NajemDetailProvider locale={locale}>
      <SoloPresentationContext.Provider value={{ personalised, markPersonalised: () => setPersonalised(true), inputRef }}>
        {children}
      </SoloPresentationContext.Provider>
    </NajemDetailProvider>
  );
}

function useSoloFinancial() {
  const detail = useDetailCommission();
  const presentation = useContext(SoloPresentationContext);
  if (!presentation) throw new Error("Missing SoloFinancialProvider");
  const text = copy[detail.locale];
  const formatCurrency = publicCurrency;
  const rentLabel = (presentation.personalised ? text.entered : text.example).replace("{rent}", formatCurrency(detail.total));
  return { ...detail, ...presentation, text, rentLabel, formatCurrency };
}

function ChangeRentLink() {
  const { text, inputRef } = useSoloFinancial();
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

export function SoloCommission() {
  const { total, setTotal, locale, inputRef, markPersonalised, text, rentLabel, formatCurrency } = useSoloFinancial();
  const precise = detailSchedule(total);
  const schedule = publicSchedule(total);
  const first = schedule[0];
  const displayedTotal = roundPublicGrosze(total);
  const deferred = displayedTotal - first;
  const summary = `${formatPublicSchedule(schedule)} = ${formatCurrency(total)}`;

  return (
    <section id={locale === "en" ? "calculator" : "kalkulator"} tabIndex={-1} aria-labelledby="solo-calculator-title" className={`scroll-mt-24 space-y-4 sm:space-y-5 ${theme}`}>
      <h2 id="solo-calculator-title" className="font-serif text-3xl leading-tight text-white sm:text-4xl">{text.title}</h2>
      <p className="max-w-3xl leading-relaxed text-neutral-200">{text.intro}</p>
      <div className={panel} data-najem-payment>
        <HomeSplitCalculator
          locale={locale}
          commission={total / 100}
          installment={precise[0] / 100}
          detailLastInstallment={precise[11] / 100}
          setCommission={value => {
            setTotal(Math.round(value * 100));
            markPersonalised();
          }}
          split={{ inputLabel: text.inputLabel, sliderLabel: text.sliderLabel, helper: text.helper, inputRef }}
        />
        <p data-solo-rent-label className="mt-4 text-sm leading-relaxed text-neutral-200" aria-live="polite">{rentLabel}</p>

        <h3 className="mt-3 font-serif text-2xl leading-tight text-white sm:text-3xl">{text.compare}</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]" aria-live="polite" aria-atomic="true">
          <article data-solo-plan="solo" className="min-w-0 rounded-2xl bg-[#0A2530] p-5 ring-1 ring-amber-200/40 sm:p-6">
            <h4 className="font-serif text-2xl text-white">{text.solo}</h4>
            <p className="text-sm font-semibold text-amber-100">{text.soloPeriod}</p>
            <dl className="mt-3 space-y-2 text-sm text-neutral-200">
              <div><dt>{text.single}</dt><dd data-solo-first className="font-serif text-4xl leading-tight tabular-nums text-amber-200 [overflow-wrap:anywhere] sm:text-5xl">{formatCurrency(total)}</dd></div>
              <div className="flex flex-wrap justify-between gap-1 border-t border-white/10 pt-2"><dt>{text.total}</dt><dd data-solo-total className="font-semibold text-white">{formatCurrency(total)}</dd></div>
              <div className="flex flex-wrap justify-between gap-1"><dt>{text.soloRemaining}</dt><dd data-solo-remaining className="font-semibold text-white">{formatCurrency(0)}</dd></div>
            </dl>
          </article>
          <article data-solo-plan="split" className="min-w-0 rounded-2xl bg-[#0A2530] p-4 ring-1 ring-white/10">
            <h4 className="text-sm font-bold text-white">{text.split}</h4>
            <p className="text-sm font-semibold text-amber-100">{text.splitPeriod}</p>
            <dl className="mt-3 space-y-2 text-sm text-neutral-200">
              <div><dt>{text.first}</dt><dd data-solo-split-first className="font-serif text-2xl leading-tight tabular-nums text-amber-100 [overflow-wrap:anywhere] sm:text-3xl">{formatCurrency(first)}</dd></div>
              <div className="flex flex-wrap justify-between gap-1 border-t border-white/10 pt-2"><dt>{text.total}</dt><dd data-solo-split-total className="font-semibold text-white">{formatCurrency(total)}</dd></div>
              <div className="flex flex-wrap justify-between gap-1"><dt>{text.remaining}</dt><dd data-solo-split-remaining className="font-semibold text-white">{formatCurrency(deferred)}</dd></div>
            </dl>
            <a className={linkClass} href={`/${locale}/najem-split`}>{text.explore}</a>
            <LandlordDetails label={text.schedule} closeLabel={text.collapse}>
              <p data-solo-schedule-summary className="text-sm font-semibold leading-relaxed tabular-nums text-amber-100 [overflow-wrap:anywhere]">{summary}</p>
              <ol className="grid gap-2 sm:grid-cols-2" aria-label={text.schedule}>
                {schedule.map((value, index) => (
                  <li key={index} data-solo-instalment className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-2 gap-y-1 rounded-xl bg-[#123746] px-3 py-2 text-sm text-neutral-200 ring-1 ring-white/10">
                    <span>{text.instalment} {index + 1}</span><strong className="tabular-nums text-white">{formatCurrency(value)}</strong>
                  </li>
                ))}
              </ol>
            </LandlordDetails>
          </article>
        </div>

        {total < 1200 && <p className="mt-3 text-sm text-neutral-200">{text.neutral}</p>}
        <p className="mt-3 text-sm leading-relaxed text-neutral-200">{text.same}</p>

      </div>
    </section>
  );
}

export function SoloRelettingCalculator() {
  const { total, locale, text, rentLabel, formatCurrency } = useSoloFinancial();
  const schedule = detailSchedule(total);

  return (
    <div data-najem-discount className={`${panel} ${theme}`}>
      <h3 className="font-serif text-2xl leading-tight text-white">{text.discountTitle}</h3>
      <p data-solo-discount-rent className="mt-2 text-sm leading-relaxed text-neutral-200" aria-live="polite">{rentLabel}</p>
      <ChangeRentLink />
      <DiscountCalculator
        totalMonths={detailInstallmentCount}
        monthlyInstallment={schedule[0]}
        formatCurrency={formatCurrency}
        detail={{
          locale,
          schedule,
          previousPlan: "solo",
          soloPresentation: {
            instruction: text.discountInstruction,
            month: text.discountMonth,
            months: text.discountMonths,
            past: text.discountPast,
            handover: text.discountHandover,
            future: text.discountFuture,
            standardCommission: text.discountStandard,
            previousCommission: text.previousPaid,
            previousOutstanding: text.previousRemaining,
            soloOption: text.solo,
            splitOption: text.split,
          },
        }}
      />
      <p className="mt-4 text-sm leading-relaxed text-neutral-200">{text.educational}</p>
    </div>
  );
}

export function SoloAssistanceExample() {
  const { total, locale, text, rentLabel, formatCurrency } = useSoloFinancial();
  const monthly = publicAssistance(total);
  const showExample = total > 0;
  return (
    <div className="mt-3">
      <div aria-live="polite" aria-atomic="true">
        {showExample && (
          <>
            <p data-solo-assistance-price className="font-serif text-3xl leading-tight tabular-nums text-amber-200 [overflow-wrap:anywhere] sm:text-4xl">
              {locale === "en" ? `PLN ${publicAmount(monthly)}` : formatCurrency(monthly)} {text.assistancePeriod}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-200">{rentLabel}</p>
            {monthly === 0 && <p className="mt-1 text-xs text-neutral-200">{text.neutral}</p>}
          </>
        )}
      </div>
      <ChangeRentLink />
    </div>
  );
}
