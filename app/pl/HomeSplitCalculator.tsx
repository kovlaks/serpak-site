"use client";

import { useRef, useState, type PointerEvent, type ReactNode, type RefObject } from "react";
import { Container } from "../../components/layout/Container";
import { HomeRentalZone } from "./HomeRentalZone";
import { HomeTenantDiscount } from "./HomeTenantDiscount";
import { detailAmount, parseDetailGrosze } from "./detail-commission-money";
import homeStyles from "./home.module.css";

const installmentCount = 12;
const minimumSliderRent = 1_000;
const maximumSliderRent = 15_000;
const defaultRent = 4_800;
const sliderStep = 100;
const paymentHeadingClass = "text-xs font-semibold tracking-wider";

const copy = {
  pl: {
    soloHeading: "NAJEM SOLO · JEDNORAZOWO",
    splitHeading: "NAJEM SPLIT · 12 RAT",
    interest: "0 zł odsetek",
    grossPrice: "Cena brutto",
    installments: "Raty miesięczne:",
    splitCta: "Poznaj Najem Split",
    validation: "Wpisz kwotę od 1 000 do 15 000 zł w pełnych złotych.",
    soloLabel: "Prowizja Najem Solo w złotych",
    sliderLabel: "Prowizja – suwak",
  },
  ru: {
    soloHeading: "ТАРИФ SOLO · ЕДИНОВРЕМЕННО",
    splitHeading: "ТАРИФ SPLIT · 12 ПЛАТЕЖЕЙ",
    interest: "0 zł процентов",
    grossPrice: "Цена с НДС",
    installments: "Ежемесячные платежи:",
    splitCta: "Подробнее о тарифе Split",
    validation: "Введите сумму от 1 000 до 15 000 zł без дробной части.",
    soloLabel: "Комиссия по тарифу Solo в злотых",
    sliderLabel: "Размер комиссии",
  },
  en: {
    soloHeading: "SOLO PLAN · ONE-OFF PAYMENT",
    splitHeading: "SPLIT PLAN · 12 INSTALMENTS",
    interest: "0 zł interest",
    grossPrice: "Price including VAT",
    installments: "Monthly instalments",
    splitCta: "Explore the Split Plan",
    validation: "Enter a whole amount between 1,000 and 15,000 zł.",
    soloLabel: "Solo Plan commission in Polish zlotys",
    sliderLabel: "Commission amount",
  },
};

const homepageCopy = {
  pl: {
    heading: "Koszt naszej usługi",
    base: "jednomiesięcznego bazowego czynszu najmu",
    paymentOptions: "Jedna usługa. Dwa sposoby płatności.",
    instruction: "Podaj miesięczny bazowy czynsz najmu i sprawdź wysokość rat.",
    input: "Miesięczny bazowy czynsz najmu",
    slider: "Miesięczny bazowy czynsz najmu (suwak)",
    payer: "Prowizję płaci właściciel. Najemca płaci 0 zł prowizji. VAT w cenie.",
    solo: "Najem Solo",
    soloPeriod: "Jednorazowo",
    split: "Najem Split",
    splitPeriod: "12 miesięcznych rat",
    sameCommission: "Ta sama prowizja. Bez dodatkowych kosztów rat.",
  },
  ru: {
    heading: "Стоимость услуги",
    base: "месячной базовой арендной платы",
    paymentOptions: "Одна услуга. Два способа оплаты.",
    instruction: "Укажите месячную базовую арендную плату и рассчитайте размер платежей.",
    input: "Месячная базовая арендная плата",
    slider: "Месячная базовая арендная плата (ползунок)",
    payer: "Комиссию оплачивает собственник. Для арендатора комиссия составляет 0 zł. НДС включён.",
    solo: "Тариф Solo",
    soloPeriod: "Единовременно",
    split: "Тариф Split",
    splitPeriod: "12 ежемесячных платежей",
    sameCommission: "Та же комиссия. Без дополнительных расходов за рассрочку.",
  },
  en: {
    heading: "Our Brokerage Fee",
    base: "of one month's base rent",
    paymentOptions: "One Service. Two Payment Options.",
    instruction: "Enter the monthly base rent to calculate your instalments.",
    input: "Monthly Base Rent",
    slider: "Monthly Base Rent (slider)",
    payer: "The landlord pays the commission. Tenants pay no commission. VAT included.",
    solo: "Solo Plan",
    soloPeriod: "One-off payment",
    split: "Split Plan",
    splitPeriod: "12 monthly instalments",
    sameCommission: "Same commission. No extra instalment charges.",
  },
};

function parseRent(value: string) {
  const trimmed = value.trim();
  if (!/^(\d+|\d{1,3}(?:[ \u00a0\u202f]\d{3})+)$/.test(trimmed)) return null;

  const rent = Number(trimmed.replace(/[ \u00a0\u202f]/g, ""));
  return rent >= minimumSliderRent && rent <= maximumSliderRent ? rent : null;
}

function formatAmount(zlotys: number) {
  return String(zlotys).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
}

function formatCurrency(zlotys: number) {
  return `${formatAmount(zlotys)}\u00a0zł`;
}

export function useHomepageCommission() {
  const [commission, setCommission] = useState(defaultRent);
  const installment = Math.round(commission / installmentCount);
  return { commission, installment, setCommission };
}

export function HomeCommissionSections({ locale, children }: { locale: keyof typeof copy; children: ReactNode }) {
  const { commission, installment, setCommission } = useHomepageCommission();

  return (
    <>
      <HomeSplitCalculator locale={locale} commission={commission} installment={installment} setCommission={setCommission} />
      {children}
      <HomeTenantDiscount
        locale={locale}
        calculator={{ monthlyInstallment: installment, totalMonths: installmentCount, formatCurrency, homeCommission: commission }}
        example={{
          rent: formatCurrency(commission),
          installments: `${installmentCount} × ${formatCurrency(installment)}`,
        }}
      />
      <HomeRentalZone locale={locale} commission={commission} />
    </>
  );
}

export function HomeSplitCalculator({
  locale,
  commission,
  installment,
  setCommission,
  detailLastInstallment,
  landlord,
  split,
}: {
  locale: keyof typeof copy;
  commission: number;
  installment: number;
  setCommission: (commission: number) => void;
  detailLastInstallment?: number;
  split?: { inputLabel: string; sliderLabel: string; helper: string; inputRef: RefObject<HTMLInputElement | null> };
  landlord?: { heading: string; description: string; inputLabel: string; baseExclusion: string; payment: string; inputRef: RefObject<HTMLInputElement | null> };
}) {
  const text = copy[locale];
  const homeText = homepageCopy[locale];
  const inputLabel = landlord?.inputLabel ?? homeText.input;
  const [draft, setDraft] = useState<string | null>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  const isDetail = detailLastInstallment !== undefined;
  const hasDifferentFinal = isDetail && detailLastInstallment !== installment;
  const displayAmount = (value: number) => isDetail ? detailAmount(Math.round(value * 100), locale) : formatAmount(value);
  const displayCurrency = (value: number) => `${displayAmount(value)}\u00a0zł`;
  const parseValue = (value: string) => {
    if (!isDetail) return parseRent(value);
    const parsed = parseDetailGrosze(value);
    return parsed === null ? null : parsed / 100;
  };
  const amount = draft ?? displayAmount(commission);
  const invalid = draft !== null && draft.trim() !== "" && parseValue(draft) === null;
  const detailValidation = {
    pl: "Wpisz poprawną kwotę od 0 zł, z maksymalnie dwoma miejscami po przecinku.",
    ru: "Введите сумму от 0 zł, не более двух знаков после запятой.",
    en: "Enter a valid amount from 0 zł, using up to two decimal places.",
  }[locale];
  // The range thumb uses 100 zł steps while the entered commission keeps its exact value.
  const roundedSliderRent = Math.round(commission / sliderStep) * sliderStep;
  const sliderRent = isDetail ? Math.max(minimumSliderRent, Math.min(maximumSliderRent, roundedSliderRent)) : roundedSliderRent;

  function updateDraft(value: string) {
    setDraft(value);
    const rent = parseValue(value);
    if (rent !== null) setCommission(rent);
  }

  function moveIndicator(event: PointerEvent<HTMLDivElement>) {
    const indicator = indicatorRef.current;
    if (event.pointerType !== "mouse" || !indicator) return;

    indicator.style.translate = `${event.clientX}px ${event.clientY}px`;
    indicator.setAttribute("data-visible", "");
  }

  function hideIndicator() {
    indicatorRef.current?.removeAttribute("data-visible");
  }

  const isHomepage = !isDetail;
  const amountInput = (
    <>
      <label className={`relative ${isHomepage ? "mt-1.5" : "mt-3"} flex min-h-12 cursor-text items-center justify-center gap-[16px] rounded-xl bg-sky-200 ${split ? "px-2 sm:px-10" : "px-10"} py-2 font-serif text-2xl tabular-nums text-[var(--home-background)] sm:text-3xl ${homeStyles.commissionAmount}`}>
        <span className="sr-only">{split?.inputLabel ?? (isHomepage ? inputLabel : text.soloLabel)}</span>
        {/* Let the native input extend past the measured text without moving the currency label. */}
        <span className="relative min-h-[1lh] min-w-[1ch] overflow-visible">
          <span aria-hidden="true" className="invisible block whitespace-pre">
            {amount}
          </span>
          <input
            id="home-split-rent"
            ref={split?.inputRef ?? landlord?.inputRef}
            type="text"
            inputMode={isDetail ? "decimal" : "numeric"}
            value={amount}
            onChange={(event) => updateDraft(event.currentTarget.value)}
            onBlur={() => setDraft(null)}
            onKeyDown={(event) => {
              if (event.key === "Enter") event.currentTarget.blur();
            }}
            aria-invalid={invalid || undefined}
            aria-describedby={split ? `split-rent-helper${invalid ? " home-split-rent-error" : ""}` : invalid ? "home-split-rent-error" : undefined}
            className={`absolute inset-y-0 -left-[0.25em] w-[calc(100%_+_0.5em)] min-w-0 appearance-none rounded-none border-0 bg-transparent p-0 text-center ${homeStyles.commissionInput}`}
          />
        </span>
        <span aria-hidden="true">zł</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`pointer-events-none absolute right-3.5 size-4 opacity-70${split ? " hidden sm:block" : ""}`}
        >
          <path d="m4 20 4.5-1 11-11a2 2 0 0 0-3.5-3.5l-11 11L4 20Zm10-13 3 3" />
        </svg>
      </label>
      {invalid && (
        <p id="home-split-rent-error" className="mt-2 text-sm text-rose-300">
          {isDetail ? detailValidation : text.validation}
        </p>
      )}
    </>
  );

  const amountSlider = (
    <div className={isHomepage ? "mt-1" : "mt-3 border-t border-[var(--home-border)] pt-2"}>
      <div
        onPointerEnter={moveIndicator}
        onPointerMove={moveIndicator}
        onPointerLeave={hideIndicator}
        onPointerCancel={hideIndicator}
      >
        <input
          type="range"
          min={minimumSliderRent}
          max={maximumSliderRent}
          step={sliderStep}
          value={sliderRent}
          aria-label={split?.sliderLabel ?? (isHomepage ? homeText.slider : text.sliderLabel)}
          aria-valuetext={formatCurrency(sliderRent)}
          onChange={(event) => {
            setCommission(event.currentTarget.valueAsNumber);
            setDraft(null);
          }}
          className="block h-8 w-full min-w-0 cursor-pointer accent-amber-400 [color-scheme:dark]"
        />
        <span ref={indicatorRef} aria-hidden="true" className={homeStyles.commissionSliderIndicator} />
      </div>
      <div className="flex justify-between gap-2 text-xs text-neutral-200" aria-hidden="true">
        <span>{formatCurrency(minimumSliderRent)}</span>
        <span>{formatCurrency(maximumSliderRent)}</span>
      </div>
    </div>
  );

  const installmentCards = (
    <div aria-hidden="true" className={isHomepage
      ? "mt-2 grid grid-cols-6 gap-1 sm:gap-2 lg:grid-cols-12"
      : `mt-3 grid grid-cols-12 gap-1 sm:grid-cols-6 sm:gap-2 lg:grid-cols-12 ${homeStyles.installmentGrid}`}>
      {Array.from({ length: installmentCount }, (_, index) => (
        <div key={index} className={`grid content-center gap-0.5 rounded-md bg-amber-300 ${isHomepage ? "px-0.5 py-1 leading-tight" : "py-2"} text-center text-xs tabular-nums text-[var(--home-background)] sm:text-sm`}>
          <span className={`opacity-75 ${homeStyles.installmentNumber}`}>{index + 1}</span>
          <strong className={isHomepage ? "whitespace-nowrap" : "max-sm:hidden"}>{displayAmount(hasDifferentFinal && index === installmentCount - 1 ? detailLastInstallment : installment)}</strong>
        </div>
      ))}
    </div>
  );

  const installmentSummary = (
    <p aria-live="polite" aria-atomic="true" className={`font-serif ${isHomepage ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"} leading-tight tabular-nums text-amber-300`}>
      <span className="sr-only">{text.installments} </span>
      {hasDifferentFinal ? `11 × ${displayCurrency(installment)} + ${displayCurrency(detailLastInstallment)}` : `${installmentCount} × ${displayCurrency(installment)}`}
    </p>
  );

  const splitCta = <a href={`/${locale}/najem-split`} className={`w-full lg:w-auto ${homeStyles.primaryButton}`}>{text.splitCta}</a>;

  const panel = (
    <div className={`${isHomepage ? "mt-3 p-3 sm:p-4" : "mt-5 p-4 sm:mt-6 sm:p-6"} min-w-0 bg-[var(--home-panel)] text-white ${homeStyles.panel}`}>
      {isHomepage ? (
        <>
          <p aria-hidden="true" className={paymentHeadingClass}>{inputLabel.toLocaleUpperCase(locale)}</p>
          {amountInput}
          {amountSlider}

          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[var(--home-border)] pt-2">
            <div>
              <h3 className={paymentHeadingClass}><a href={`/${locale}/najem-solo`} className="underline decoration-amber-200/50 underline-offset-4 hover:text-amber-200">{homeText.solo}</a></h3>
              <p className="text-sm text-neutral-200">{homeText.soloPeriod}</p>
            </div>
            <p aria-live="polite" aria-atomic="true" className="font-serif text-2xl leading-tight tabular-nums text-amber-300 sm:text-3xl">
              {displayCurrency(commission)}
            </p>
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[var(--home-border)] pt-2">
            <div>
              <h3 className={paymentHeadingClass}>{homeText.split}</h3>
              <p className="text-sm text-neutral-200">{homeText.splitPeriod}</p>
            </div>
            {installmentSummary}
          </div>
          {installmentCards}

          <div className="mt-3 flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-sm text-neutral-200">{homeText.sameCommission}</p>
            {splitCta}
          </div>
        </>
      ) : (
        <>
          <h3 className={paymentHeadingClass}>{text.soloHeading}</h3>
          {amountInput}
          <h3 className={`mt-4 ${paymentHeadingClass}`}>{text.splitHeading}</h3>
          {installmentCards}

          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            {installmentSummary}
            <p className="text-sm text-neutral-200/90">
              <strong className="font-semibold text-amber-200">{text.interest}</strong> · {text.grossPrice}
            </p>
          </div>
          {amountSlider}

          {!isDetail && <div className="mt-4 flex flex-col items-center gap-1 lg:flex-row-reverse lg:justify-between">
            {splitCta}
          </div>}
        </>
      )}
    </div>
  );

  if (split) return (
    <div className="min-w-0 max-w-xl">
      <p className={paymentHeadingClass} aria-hidden="true">{split.inputLabel}</p>
      {amountInput}
      <p id="split-rent-helper" className="mt-2 text-sm leading-relaxed text-neutral-200">{split.helper}</p>
      {amountSlider}
    </div>
  );

  if (isDetail) return panel;

  return (
    <section
      id={landlord ? "pricing" : "najem-split"}
      tabIndex={landlord ? -1 : undefined}
      aria-labelledby="home-split-title"
      className={`scroll-mt-20 py-6 sm:py-8 ${homeStyles.commissionSection}${landlord ? " rounded-3xl" : ""}`}
    >
      <Container>
        {landlord && <div id="cost" className="scroll-mt-24" />}
        {landlord ? (
          <>
            <h2 id="home-split-title" className="font-serif text-2xl leading-tight sm:text-3xl">{landlord.heading}</h2>
            <p className="mt-2 text-sm leading-relaxed">{landlord.description}</p>
            <h3 className="mt-4 font-serif text-2xl leading-tight sm:text-3xl">{homeText.heading}</h3>
          </>
        ) : <h2 id="home-split-title" className="font-serif text-2xl leading-tight sm:text-3xl">{homeText.heading}</h2>}
        <p className="mt-1 flex items-center gap-2">
          <strong className="font-serif text-4xl font-normal leading-none tabular-nums sm:text-5xl">100%</strong>
          <span className="min-w-0 text-sm font-semibold">{homeText.base}</span>
        </p>
        <p className="mt-1 text-sm">{homeText.payer}</p>
        {landlord && <p className="mt-1 text-sm">{landlord.baseExclusion}</p>}
        <h3 className="mt-3 font-serif text-xl leading-tight sm:text-2xl">{homeText.paymentOptions}</h3>
        {!landlord && <p className="mt-1 text-sm">{homeText.instruction}</p>}

        {panel}
        {landlord && <p className="mt-4 text-sm leading-relaxed">{landlord.payment}</p>}
      </Container>
    </section>
  );
}
