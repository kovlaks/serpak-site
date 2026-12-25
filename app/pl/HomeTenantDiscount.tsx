import { useState, type KeyboardEvent } from "react";
import { Container } from "../../components/layout/Container";
import styles from "./home.module.css";
import { detailCopy } from "./detail-commission-copy";
import { formatPublicSchedule, publicCurrency, publicDiscount } from "./public-money";
import widget from "./home-tenant-discount.module.css";

const timeline = [
  { color: "bg-[var(--home-background)] text-white ring-1 ring-inset ring-white/15" },
  { color: "bg-amber-300/20 text-amber-100 ring-1 ring-inset ring-amber-200/30" },
  { color: "bg-amber-300 text-[#0C2D3A]" },
];

const copy = {
  pl: {
    eyebrow: "NAJEM SPLIT",
    heading: "Zmiana najemcy z rabatem",
    description: "Przy ponownym wynajęciu tego samego mieszkania możesz otrzymać do 100% rabatu na nową prowizję, zgodnie z warunkami umowy.",
    calculator: "Oblicz swój rabat",
    instruction: "Wybierz miesiąc przekazania mieszkania nowemu najemcy.",
    handover: "Przekazanie mieszkania nowemu najemcy",
    explanation: "Czas poszukiwania nowego najemcy wlicza się do okresu rozliczeniowego. Dotychczasowy harmonogram płatności pozostaje bez zmian.",
    eligibility: "Rabat uwzględnia przyszłe części pierwotnego harmonogramu, także opłacone z góry. Nie jest zwrotem poprzedniej prowizji.",
    month: "Miesiąc",
    months: "Miesiące",
    past: "Poprzedni najem",
    future: "Przyszłe raty",
    futureSingle: "Przyszła rata",
    share: "prowizji",
    newCommission: "Nowa prowizja z VAT (przy tej samej podstawie)",
    rent: "Czynsz:",
    discount: "Możliwy rabat",
    cta: "Zobacz, jak działa rabat →",
  },
  ru: {
    eyebrow: "ТАРИФ SPLIT",
    heading: "Замена арендатора со скидкой",
    description: "При повторной сдаче той же квартиры возможна скидка до 100% на новую комиссию согласно условиям договора.",
    calculator: "Рассчитайте свою скидку",
    instruction: "Выберите месяц передачи квартиры новому арендатору.",
    handover: "Передача квартиры новому арендатору",
    explanation: "Время поиска нового арендатора учитывается при расчёте скидки. Предыдущий график платежей сохраняется.",
    eligibility: "При расчёте скидки учитываются будущие части первоначального графика, в том числе оплаченные заранее. Скидка не является возвратом предыдущей комиссии.",
    month: "Месяц",
    months: "Месяцы",
    past: "Предыдущая аренда",
    future: "Будущие платежи",
    futureSingle: "Будущий платёж",
    share: "комиссии",
    newCommission: "Новая комиссия с НДС (при той же базе)",
    rent: "Арендная плата:",
    discount: "Возможная скидка",
    cta: "Узнать, как действует скидка →",
  },
  en: {
    eyebrow: "SPLIT PLAN",
    heading: "Discounts on Tenant Replacement",
    description: "When re-letting the same apartment, you may qualify for a discount of up to 100% on the new commission, subject to the agreement.",
    calculator: "Calculate Your Discount",
    instruction: "Select the month when the apartment is handed over to the new tenant.",
    handover: "Handover to the new tenant",
    explanation: "The search period counts towards the discount calculation. The previous payment schedule remains unchanged.",
    eligibility: "The discount includes future portions of the original schedule, even if prepaid. It is not a refund of the previous commission.",
    month: "Month",
    months: "Months",
    past: "Previous tenancy",
    future: "Future instalments",
    futureSingle: "Future instalment",
    share: "of the commission",
    newCommission: "New commission including VAT (same base rent)",
    rent: "Rent:",
    discount: "Potential discount",
    cta: "See How the Discount Works →",
  },
};

type DiscountPresentation = {
  instruction: string;
  month: string;
  months: string;
  past: string;
  handover: string;
  future: string;
  standardCommission: string;
};

type SoloDiscountPresentation = DiscountPresentation & {
  previousCommission: string;
  previousOutstanding: string;
  soloOption: string;
  splitOption: string;
  sequence?: string;
  note?: string;
};

type DiscountCalculatorProps = {
  monthlyInstallment: number;
  totalMonths: number;
  formatCurrency: (amount: number) => string;
  homeLocale?: keyof typeof copy;
  homeCommission?: number;
  detail?: {
    locale: keyof typeof detailCopy;
    schedule: number[];
    previousPlan: "solo" | "split";
    splitPresentation?: DiscountPresentation;
    soloPresentation?: SoloDiscountPresentation;
  };
};

export function HomeTenantDiscount({
  locale = "pl",
  calculator,
  example,
}: {
  locale?: keyof typeof copy;
  calculator: DiscountCalculatorProps;
  example: { rent: string; installments: string };
}) {
  const text = copy[locale];
  return (
    <section aria-labelledby="tenant-discount-title" className={`${styles.section} ${styles.ownerSection} ${styles.lightSection}`}>
      <Container className="grid gap-5 md:grid-cols-[minmax(0,9fr)_minmax(0,11fr)] md:grid-rows-[1fr_auto_auto_1fr] md:gap-x-9 md:gap-y-0 lg:gap-x-16">
        <div className="min-w-0 md:col-start-1 md:row-start-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--home-panel)]">{text.eyebrow}</p>
          <h2 id="tenant-discount-title" className={`mt-3 ${styles.sectionHeading}`}>{text.heading}</h2>
          <p className="mt-4 max-w-md leading-relaxed text-[#0C2D3A]/80">
            {text.description}
          </p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#0C2D3A]/80">{text.explanation} {text.eligibility}</p>
        </div>

        <div className="min-w-0 rounded-2xl border border-[var(--home-border)] bg-[var(--home-panel)] p-4 sm:p-6 md:col-start-2 md:row-span-4 md:row-start-1">
          <h3 className="font-serif text-2xl text-white">{text.calculator}</h3>
          <div className={`mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm ${styles.sectionCopy}`}>
            <p>{text.rent} <strong className="whitespace-nowrap text-white">{example.rent}</strong></p>
            <p className="whitespace-nowrap font-semibold text-white">{example.installments}</p>
          </div>
          <DiscountCalculator {...calculator} homeLocale={locale} />
        </div>

        <a href={`/${locale}/najem-split#rabat`} className={`${styles.primaryButton} justify-self-start md:col-start-1 md:row-start-3 md:mt-5`}>
          {text.cta}
        </a>
      </Container>
    </section>
  );
}

const [previous, departure, future] = timeline;

export function DiscountCalculator({ monthlyInstallment, totalMonths, detail, homeLocale = "pl", homeCommission }: DiscountCalculatorProps) {
  const [selectedMonth, setSelectedMonth] = useState(9);
  const [previewMonth, setPreviewMonth] = useState<number | null>(null);
  const remaining = totalMonths - selectedMonth;
  const localized = detail ? detailCopy[detail.locale] : null;
  const home = copy[homeLocale];
  const solo = detail?.soloPresentation;
  const presentation = solo ?? detail?.splitPresentation;
  const discountLabel = localized?.discount ?? home.discount;
  const percent = new Intl.NumberFormat(homeLocale === "en" ? "en-GB" : homeLocale, { style: "percent", maximumFractionDigits: 1 });
  const totalGrosze = detail
    ? detail.schedule.reduce((sum, amount) => sum + amount, 0)
    : Math.round((homeCommission ?? monthlyInstallment * totalMonths) * 100);
  const display = publicDiscount(totalGrosze, selectedMonth);
  const discountAmount = (month: number) => publicDiscount(totalGrosze, month).discount;
  const discount = publicCurrency(display.discount);
  const monthLabel = (month: number) => `${presentation?.month ?? localized?.month ?? home.month} ${month}`;
  const monthLabels = (first: number, last: number) =>
    first === last ? monthLabel(first) : `${presentation?.months ?? localized?.months ?? home.months} ${first}–${last}`;
  const legend = [
    selectedMonth > 1 && {
      color: previous.color,
      label: `${monthLabels(1, selectedMonth - 1)} · ${presentation?.past ?? localized?.past ?? home.past}`,
    },
    {
      color: departure.color,
      label: localized ? `${monthLabel(selectedMonth)} · ${presentation?.handover ?? localized.handover}` : (
        <>
          {home.month} <span className="inline-block min-w-[2ch] text-center tabular-nums">{selectedMonth}</span> · {home.handover}
        </>
      ),
    },
    remaining > 0 && {
      color: future.color,
      label: `${monthLabels(selectedMonth + 1, totalMonths)} · ${presentation?.future ?? localized?.future ?? (remaining === 1 ? home.futureSingle : home.future)}`,
    },
  ];

  function handleMonthKey(event: KeyboardEvent<HTMLButtonElement>, month: number) {
    if (event.key === "Escape") setPreviewMonth(null);

    const nextMonth = {
      ArrowLeft: month - 1,
      ArrowRight: month + 1,
      ArrowUp: month - 6,
      ArrowDown: month + 6,
      Home: 1,
      End: totalMonths,
    }[event.key];
    if (nextMonth === undefined) return;

    event.preventDefault();
    const next = event.currentTarget.parentElement?.children[nextMonth - 1];
    if (next instanceof HTMLButtonElement) next.focus();
  }

  return (
    <>
      <figure className="mt-4">
        <p id="departure-instruction" className={`mb-2 flex items-start gap-2 text-sm ${styles.sectionCopy}`}>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mt-1 size-4 shrink-0 text-amber-300"
          >
            <path d="M9 9 15 22l1.8-5.2L22 15 9 9ZM7 2v3M2 7h3m-1 5 2-2m4-4 2-2M3 3l2 2" />
          </svg>
          {presentation?.instruction ?? (localized ? (detail?.previousPlan === "solo" ? localized.soloInstruction : localized.instruction) : home.instruction)}
        </p>
        <div
          role="group"
          aria-labelledby="departure-instruction"
          className={`grid grid-cols-6 gap-1.5 sm:gap-2 ${widget.months}`}
        >
          {Array.from({ length: totalMonths }, (_, index) => {
            const month = index + 1;
            const period = month < selectedMonth ? previous : month === selectedMonth ? departure : future;
            const tooltip = `${discountLabel}: ${publicCurrency(discountAmount(month))}`;
            return (
              <button
                key={month}
                type="button"
                aria-label={monthLabel(month)}
                aria-pressed={month === selectedMonth}
                aria-describedby={`discount-preview-${month}`}
                className={`relative flex h-9 cursor-pointer items-center justify-center rounded-lg text-sm font-semibold tabular-nums sm:h-10 ${period.color} ${widget.month}`}
                onKeyDown={(event) => handleMonthKey(event, month)}
                onClick={() => setSelectedMonth(month)}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setPreviewMonth(month);
                }}
                onPointerLeave={() => setPreviewMonth(null)}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) setPreviewMonth(month);
                }}
                onBlur={() => setPreviewMonth(null)}
              >
                {month}
                <span
                  role="tooltip"
                  id={`discount-preview-${month}`}
                  hidden={previewMonth !== month}
                  className={`pointer-events-none absolute bottom-full z-10 mb-2 whitespace-nowrap rounded-lg bg-[var(--home-deep)] px-2.5 py-1.5 text-xs font-medium text-white shadow-lg ring-1 ring-amber-200/30 ${widget.tooltip}`}
                >
                  {tooltip}
                </span>
              </button>
            );
          })}
        </div>
        <figcaption className="mt-4">
          <ul role="list" className={`grid content-start gap-1.5 text-sm ${styles.sectionCopy} ${widget.legend}`}>
            {legend.map((item) => item && (
              <li key={item.color} className="flex items-start gap-2">
                <span aria-hidden="true" className={`mt-1.5 size-2.5 shrink-0 rounded-sm ${item.color}`} />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </figcaption>
      </figure>
      {solo && (
        <dl aria-live="polite" className="mt-4 space-y-2 border-t border-white/10 pt-3 text-sm text-white">
          <div className="flex flex-wrap justify-between gap-2">
            <dt>{solo.previousCommission}</dt>
            <dd data-solo-previous-paid className="font-semibold tabular-nums">{publicCurrency(display.total)}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt>{solo.previousOutstanding}</dt>
            <dd data-solo-previous-outstanding className="font-semibold tabular-nums">{publicCurrency(0)}</dd>
          </div>
        </dl>
      )}
      {presentation && detail && (
        <p className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-white/10 pt-3 text-sm text-white">
          {presentation.standardCommission}
          <strong data-detail-new-standard data-split-new-standard className="tabular-nums">{publicCurrency(display.total)}</strong>
        </p>
      )}
      <dl aria-live="polite" aria-atomic="true" className="mt-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-1 border-t border-[var(--home-border)] pt-3">
        <dt className="min-w-0 text-sm font-semibold text-white">
          {discountLabel}
          {display.discount > 0 && (
            <span className={`mt-1 block break-words font-normal tabular-nums ${styles.sectionCopy}`}>
              {formatPublicSchedule(display.oldRemaining.length, display.discount, { compact: true, locale: detail?.locale ?? homeLocale })}
            </span>
          )}
        </dt>
        <dd className="min-w-0 max-w-full break-words text-right text-sm tabular-nums">
          <span data-detail-discount={detail ? "" : undefined} key={discount} className={`block ${styles.advantageValue} ${widget.amount}`}>{discount}</span>
          {!detail && <span className={`mt-1 block ${styles.sectionCopy}`}>{percent.format(remaining / totalMonths)} {home.share}</span>}
        </dd>
      </dl>
      {!detail && homeCommission !== undefined && (
        <p aria-live="polite" className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-t border-white/10 pt-3 text-sm text-white">
          {home.newCommission}
          <strong className="whitespace-nowrap" data-home-new-commission>{publicCurrency(display.newTotal)}</strong>
        </p>
      )}
      {detail && localized && (
        <div className="mt-4 space-y-3 border-t border-white/10 pt-3" aria-live="polite">
          <p className="flex flex-wrap justify-between gap-2 text-sm text-white">
            {localized.newCommission}
            <strong data-detail-new-commission>{publicCurrency(display.newTotal)}</strong>
          </p>
          <div className="space-y-1 text-sm text-neutral-200">
            <p>{solo?.soloOption ?? "Najem Solo"}: {publicCurrency(display.newTotal)}</p>
            <p>{solo?.splitOption ?? "Najem Split"}: {formatPublicSchedule(display.newSchedule.length, display.newTotal, { compact: true, locale: detail.locale })}</p>
            <p>{detail.previousPlan === "solo" ? (solo?.sequence ?? localized.soloSequence) : localized.splitSequence}</p>
          </div>
          <p className="text-xs leading-relaxed text-neutral-300">{solo?.note ?? localized.note}</p>
        </div>
      )}
    </>
  );
}
