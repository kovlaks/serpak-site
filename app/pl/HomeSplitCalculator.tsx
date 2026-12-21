"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";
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
    eyebrow: "JEDNA USŁUGA · DWA SPOSOBY PŁATNOŚCI",
    heading: "Ta sama prowizja. Mniejszy ciężar dla budżetu.",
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
    eyebrow: "ОДНА УСЛУГА · ДВА СПОСОБА ОПЛАТЫ",
    heading: "Та же комиссия. Меньше нагрузка на бюджет.",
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
    eyebrow: "ONE SERVICE · TWO PAYMENT OPTIONS",
    heading: "Same Commission. Less Pressure on Your Budget.",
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

export function HomeCommissionSections({ locale, children }: { locale: keyof typeof copy; children: ReactNode }) {
  const [commission, setCommission] = useState(defaultRent);
  const installment = Math.round(commission / installmentCount);

  return (
    <>
      <HomeSplitCalculator locale={locale} commission={commission} installment={installment} setCommission={setCommission} />
      {children}
      <HomeTenantDiscount
        locale={locale}
        calculator={locale === "pl" ? { monthlyInstallment: installment, totalMonths: installmentCount, formatCurrency } : undefined}
        example={{
          rent: formatCurrency(commission),
          installments: `${installmentCount} × ${formatCurrency(installment)}`,
          discount: formatCurrency(Math.round(commission * 3 / installmentCount)),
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
  wholeZlotySummary = false,
}: {
  locale: keyof typeof copy;
  commission: number;
  installment: number;
  setCommission: (commission: number) => void;
  detailLastInstallment?: number;
  wholeZlotySummary?: boolean;
}) {
  const text = copy[locale];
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

  const isPolishHomepage = locale === "pl" && !isDetail;
  const amountInput = (
    <>
      <label className={`relative ${isPolishHomepage ? "mt-1.5" : "mt-3"} flex min-h-12 cursor-text items-center justify-center gap-[16px] rounded-xl bg-sky-200 px-10 py-2 font-serif text-2xl tabular-nums text-[var(--home-background)] sm:text-3xl ${homeStyles.commissionAmount}`}>
        <span className="sr-only">{isPolishHomepage ? "Miesięczny czynsz najmu" : text.soloLabel}</span>
        {/* Let the native input extend past the measured text without moving the currency label. */}
        <span className="relative min-h-[1lh] min-w-[1ch] overflow-visible">
          <span aria-hidden="true" className="invisible block whitespace-pre">
            {amount}
          </span>
          <input
            id="home-split-rent"
            type="text"
            inputMode={isDetail ? "decimal" : "numeric"}
            value={amount}
            onChange={(event) => updateDraft(event.currentTarget.value)}
            onBlur={() => setDraft(null)}
            onKeyDown={(event) => {
              if (event.key === "Enter") event.currentTarget.blur();
            }}
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? "home-split-rent-error" : undefined}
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
          className="pointer-events-none absolute right-3.5 size-4 opacity-70"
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
    <div className={isPolishHomepage ? "mt-1" : "mt-3 border-t border-[var(--home-border)] pt-2"}>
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
          aria-label={isPolishHomepage ? "Miesięczny czynsz najmu (suwak)" : text.sliderLabel}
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
    <div aria-hidden="true" className={isPolishHomepage
      ? "mt-2 grid grid-cols-6 gap-1 sm:gap-2 lg:grid-cols-12"
      : `mt-3 grid grid-cols-12 gap-1 sm:grid-cols-6 sm:gap-2 lg:grid-cols-12 ${homeStyles.installmentGrid}`}>
      {Array.from({ length: installmentCount }, (_, index) => (
        <div key={index} className={`grid content-center gap-0.5 rounded-md bg-amber-300 ${isPolishHomepage ? "px-0.5 py-1 leading-tight" : "py-2"} text-center text-xs tabular-nums text-[var(--home-background)] sm:text-sm`}>
          <span className={`opacity-75 ${homeStyles.installmentNumber}`}>{index + 1}</span>
          <strong className={isPolishHomepage ? "whitespace-nowrap" : "max-sm:hidden"}>{displayAmount(hasDifferentFinal && index === installmentCount - 1 ? detailLastInstallment : installment)}</strong>
        </div>
      ))}
    </div>
  );

  const installmentSummary = (
    <p aria-live="polite" aria-atomic="true" className={`font-serif ${isPolishHomepage ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"} leading-tight tabular-nums text-amber-300`}>
      <span className="sr-only">{text.installments} </span>
      {wholeZlotySummary
        ? `${installmentCount} × ${displayCurrency(Math.round(commission / installmentCount))}`
        : hasDifferentFinal
          ? `11 × ${displayCurrency(installment)} + ${displayCurrency(detailLastInstallment)}`
          : `${installmentCount} × ${displayCurrency(installment)}`}
    </p>
  );

  const splitCta = <a href={`/${locale}/najem-split`} className={`w-full lg:w-auto ${homeStyles.primaryButton}`}>{text.splitCta}</a>;

  const panel = (
    <div className={`${isPolishHomepage ? "mt-3 p-3 sm:p-4" : "mt-5 p-4 sm:mt-6 sm:p-6"} min-w-0 bg-[var(--home-panel)] text-white ${homeStyles.panel}`}>
      {isPolishHomepage ? (
        <>
          <p aria-hidden="true" className={paymentHeadingClass}>MIESIĘCZNY CZYNSZ NAJMU</p>
          {amountInput}
          {amountSlider}

          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[var(--home-border)] pt-2">
            <div>
              <h3 className={paymentHeadingClass}>Najem Solo</h3>
              <p className="text-sm text-neutral-200">Jednorazowo</p>
            </div>
            <p aria-live="polite" aria-atomic="true" className="font-serif text-2xl leading-tight tabular-nums text-amber-300 sm:text-3xl">
              {displayCurrency(commission)}
            </p>
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[var(--home-border)] pt-2">
            <div>
              <h3 className={paymentHeadingClass}>Najem Split</h3>
              <p className="text-sm text-neutral-200">12 miesięcznych rat</p>
            </div>
            {installmentSummary}
          </div>
          {installmentCards}

          <div className="mt-3 flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-sm text-neutral-200">Ta sama prowizja. Bez dodatkowych kosztów rat.</p>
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

  if (isDetail) return panel;

  return (
    <section
      id="najem-split"
      aria-labelledby="home-split-title"
      className={`scroll-mt-20 ${isPolishHomepage ? "py-6 sm:py-8" : homeStyles.section} ${homeStyles.commissionSection}`}
    >
      <Container>
        {isPolishHomepage ? (
          <>
            <h2 id="home-split-title" className="font-serif text-2xl leading-tight sm:text-3xl">Koszt naszej usługi</h2>
            <p className="mt-1 flex items-center gap-2">
              <strong className="font-serif text-4xl font-normal leading-none tabular-nums sm:text-5xl">100%</strong>
              <span className="min-w-0 text-sm font-semibold">Jednomiesięcznego czynszu najmu</span>
            </p>
            <h3 className="mt-3 font-serif text-xl leading-tight sm:text-2xl">Jedna usługa. Dwa sposoby płatności.</h3>
            <p className="mt-1 text-sm">Podaj miesięczny czynsz najmu i sprawdź wysokość rat.</p>
          </>
        ) : (
          <>
            <p className="text-xs font-semibold tracking-[0.14em]">
              {text.eyebrow}
            </p>
            <h2 id="home-split-title" className={`mt-3 ${homeStyles.sectionHeading}`}>
              {text.heading}
            </h2>
          </>
        )}

        {panel}
      </Container>
    </section>
  );
}
