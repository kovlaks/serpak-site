import { useState, type KeyboardEvent } from "react";
import { Container } from "../../components/layout/Container";
import styles from "./home.module.css";
import { detailCopy } from "./detail-commission-copy";
import widget from "./home-tenant-discount.module.css";

const timeline = [
  {
    months: [1, 2, 3, 4, 5, 6, 7, 8],
    label: {
      pl: "Miesiące 1–8 · Poprzedni najem",
      ru: "Месяцы 1-8 · Предыдущая аренда",
      en: "Months 1-8 · Previous tenancy",
    },
    color: "bg-[var(--home-background)] text-white ring-1 ring-inset ring-white/15",
  },
  {
    months: [9],
    label: {
      pl: "Miesiąc 9 · Poszukiwanie najemcy",
      ru: "Месяц 9 · Поиск арендатора",
      en: "Month 9 · Tenant search",
    },
    color: "bg-amber-300/20 text-amber-100 ring-1 ring-inset ring-amber-200/30",
  },
  {
    months: [10, 11, 12],
    label: {
      pl: "Miesiące 10–12 · Przyszłe raty",
      ru: "Месяцы 10-12 · Будущие платежи",
      en: "Months 10-12 · Future instalments",
    },
    color: "bg-amber-300 text-[#0C2D3A]",
  },
];

const copy = {
  pl: {
    eyebrow: "NAJEM SPLIT",
    heading: "Zmiana najemcy z rabatem",
    description: "Jeśli najemca wyprowadzi się wcześniej, pozostałe przyszłe raty mogą obniżyć koszt znalezienia kolejnego najemcy.",
    example: "Przykład",
    rent: "Czynsz:",
    discount: "Możliwy rabat",
    cta: "Zobacz, jak działa rabat →",
  },
  ru: {
    eyebrow: "ТАРИФ SPLIT",
    heading: "Замена арендатора со скидкой",
    description: "Если арендатор съедет раньше срока, оставшиеся будущие платежи могут уменьшить стоимость поиска следующего арендатора.",
    example: "Пример",
    rent: "Арендная плата:",
    discount: "Возможная скидка",
    cta: "Узнать, как действует скидка →",
  },
  en: {
    eyebrow: "SPLIT PLAN",
    heading: "Discounts on Tenant Replacement",
    description: "If your tenant moves out early, the remaining future instalments may reduce the cost of finding your next tenant.",
    example: "Example",
    rent: "Rent:",
    discount: "Potential discount",
    cta: "See How the Discount Works →",
  },
};

type DiscountCalculatorProps = {
  monthlyInstallment: number;
  totalMonths: number;
  formatCurrency: (amount: number) => string;
  detail?: {
    locale: keyof typeof detailCopy;
    schedule: number[];
    previousPlan: "solo" | "split";
  };
};

export function HomeTenantDiscount({
  locale = "pl",
  calculator,
  example = { rent: "3 600 zł", installments: "12 × 300 zł", discount: "900 zł" },
}: {
  locale?: keyof typeof copy;
  calculator?: DiscountCalculatorProps;
  example?: { rent: string; installments: string; discount: string };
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
        </div>

        <div className="min-w-0 rounded-2xl border border-[var(--home-border)] bg-[var(--home-panel)] p-4 sm:p-6 md:col-start-2 md:row-span-4 md:row-start-1">
          <h3 className="font-serif text-2xl text-white">{calculator ? "Oblicz swój rabat" : text.example}</h3>
          <div className={`mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm ${styles.sectionCopy}`}>
            <p>{text.rent} <strong className="whitespace-nowrap text-white">{example.rent}</strong></p>
            <p className="whitespace-nowrap font-semibold text-white">{example.installments}</p>
          </div>
          {calculator ? (
            <DiscountCalculator {...calculator} />
          ) : (
            <>
              <figure className="mt-4">
                <div aria-hidden="true" className="grid grid-cols-6 gap-1.5 sm:gap-2">
                  {timeline.flatMap(({ months, color }) => months.map((month) => (
                    <span key={month} className={`flex h-9 items-center justify-center rounded-lg text-sm font-semibold tabular-nums sm:h-10 ${color}`}>
                      {month}
                    </span>
                  )))}
                </div>
                <figcaption className="mt-4">
                  <ul role="list" className={`grid gap-1.5 text-sm ${styles.sectionCopy}`}>
                    {timeline.map(({ label, color }) => (
                      <li key={label.pl} className="flex items-start gap-2">
                        <span aria-hidden="true" className={`mt-1.5 size-2.5 shrink-0 rounded-sm ${color}`} />
                        {label[locale]}
                      </li>
                    ))}
                  </ul>
                </figcaption>
              </figure>
              <dl className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[var(--home-border)] pt-3">
                <dt className="text-sm font-semibold text-white">{text.discount}</dt>
                <dd className={`whitespace-nowrap ${styles.advantageValue}`}>{example.discount}</dd>
              </dl>
            </>
          )}
        </div>

        <a href={`/${locale}/najem-split#rabat`} className={`${styles.primaryButton} justify-self-start md:col-start-1 md:row-start-3 md:mt-5`}>
          {text.cta}
        </a>
      </Container>
    </section>
  );
}

const [previous, departure, future] = timeline;
const percent = new Intl.NumberFormat("pl-PL", { style: "percent", maximumFractionDigits: 1 });

function monthRange(first: number, last: number) {
  return first === last ? `Miesiąc ${first}` : `Miesiące ${first}–${last}`;
}

export function DiscountCalculator({ monthlyInstallment, totalMonths, formatCurrency, detail }: DiscountCalculatorProps) {
  const [selectedMonth, setSelectedMonth] = useState(9);
  const [previewMonth, setPreviewMonth] = useState<number | null>(null);
  const remaining = totalMonths - selectedMonth;
  const localized = detail ? detailCopy[detail.locale] : null;
  const discountLabel = localized?.discount ?? "Możliwy rabat";
  const discountAmount = (month: number) => detail
    ? detail.schedule.slice(month).reduce((sum, value) => sum + value, 0)
    : (totalMonths - month) * monthlyInstallment;
  const discount = formatCurrency(discountAmount(selectedMonth));
  const monthLabel = (month: number) => `${localized?.month ?? "Miesiąc"} ${month}`;
  const monthLabels = (first: number, last: number) =>
    localized ? (first === last ? monthLabel(first) : `${localized.months} ${first}–${last}`) : monthRange(first, last);
  const oldRemaining = detail?.schedule.slice(selectedMonth) ?? [];
  const newSchedule = detail?.schedule.slice(0, selectedMonth) ?? [];
  const newTotal = newSchedule.reduce((sum, value) => sum + value, 0);
  const formatSchedule = (schedule: number[]) => {
    const positive = schedule.filter(value => value > 0);
    if (!positive.length) return formatCurrency(0);
    const first = positive[0];
    const last = positive[positive.length - 1];
    return first === last
      ? `${positive.length} × ${formatCurrency(first)}`
      : `${positive.length - 1} × ${formatCurrency(first)} + ${formatCurrency(last)}`;
  };
  const legend = [
    selectedMonth > 1 && {
      color: previous.color,
      label: `${monthLabels(1, selectedMonth - 1)} · ${localized?.past ?? "Poprzedni najem"}`,
    },
    {
      color: departure.color,
      label: localized ? `${monthLabel(selectedMonth)} · ${localized.handover}` : (
        <>
          Miesiąc <span className="inline-block min-w-[2ch] text-center tabular-nums">{selectedMonth}</span> · Wyprowadzka i poszukiwanie nowego najemcy
        </>
      ),
    },
    remaining > 0 && {
      color: future.color,
      label: `${monthLabels(selectedMonth + 1, totalMonths)} · ${localized?.future ?? (remaining === 1 ? "Przyszła rata" : "Przyszłe raty")}`,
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
          {localized ? (detail?.previousPlan === "solo" ? localized.soloInstruction : localized.instruction) : "Wybierz miesiąc wyprowadzki najemcy."}
        </p>
        <div
          role="group"
          aria-labelledby="departure-instruction"
          className={`grid grid-cols-6 gap-1.5 sm:gap-2 ${widget.months}`}
        >
          {Array.from({ length: totalMonths }, (_, index) => {
            const month = index + 1;
            const period = month < selectedMonth ? previous : month === selectedMonth ? departure : future;
            const tooltip = `${discountLabel}: ${formatCurrency(discountAmount(month))}`;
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
      <dl aria-live="polite" aria-atomic="true" className="mt-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-1 border-t border-[var(--home-border)] pt-3">
        <dt className="text-sm font-semibold text-white">
          {discountLabel}
          <span className={`mt-1 block whitespace-nowrap font-normal tabular-nums ${styles.sectionCopy}`}>
            {detail ? formatSchedule(oldRemaining) : `${remaining} × ${formatCurrency(monthlyInstallment)}`}
          </span>
        </dt>
        <dd className="whitespace-nowrap text-right text-sm tabular-nums">
          <span data-detail-discount={detail ? "" : undefined} key={discount} className={`block ${styles.advantageValue} ${widget.amount}`}>{discount}</span>
          {!detail && <span className={`mt-1 block ${styles.sectionCopy}`}>{percent.format(remaining / totalMonths)} prowizji</span>}
        </dd>
      </dl>
      {detail && localized && (
        <div className="mt-4 space-y-3 border-t border-white/10 pt-3" aria-live="polite">
          <p className="flex flex-wrap justify-between gap-2 text-sm text-white">
            {localized.newCommission}
            <strong data-detail-new-commission>{formatCurrency(newTotal)}</strong>
          </p>
          <div className="space-y-1 text-sm text-neutral-200">
            <p>Najem Solo: {formatCurrency(newTotal)}</p>
            <p>Najem Split: {formatSchedule(newSchedule)}</p>
            <p>{detail.previousPlan === "solo" ? localized.soloSequence : localized.splitSequence}</p>
          </div>
          <p className="text-xs leading-relaxed text-neutral-300">{localized.note}</p>
        </div>
      )}
    </>
  );
}
