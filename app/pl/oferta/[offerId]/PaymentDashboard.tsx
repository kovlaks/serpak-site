"use client";

import { Fragment, useMemo, useRef, useState, type ComponentProps, type ReactNode } from "react";
import type { RentalPayment } from "../../../../lib/rental-data";
import { variableCategories } from "../../../../lib/rental-payments";
import { formatRentalPrice } from "../../../../lib/rental-services";
import { PaymentEditor, type EditorHandle } from "./PaymentForms";
import styles from "./rental-portal.module.css";
import layout from "./payment-dashboard.module.css";

const categories = ["rent", "administrative", "electricity", "internet", "other"] as const;
const monthFormat = new Intl.DateTimeFormat("pl-PL", { month: "long", year: "numeric", timeZone: "UTC" });

type Month = {
  month: string;
  amount: number;
  confirmed: number;
  pending: number;
  rows: { id: string; category: RentalPayment["category"]; charge: boolean; content: ReactNode }[];
};

function monthOptions(first: string, last: string) {
  const options = [];
  const cursor = new Date(`${first}-01T00:00:00Z`);
  const end = Date.parse(`${last}-01T00:00:00Z`);
  while (cursor.getTime() <= end) {
    options.push({ value: cursor.toISOString().slice(0, 7), label: monthFormat.format(cursor) });
    cursor.setUTCMonth(cursor.getUTCMonth() + 1);
  }
  return options;
}

function MonthSummary({ amount, confirmed, pending }: Month) {
  const outstanding = amount - confirmed;
  const transfer = outstanding - pending;
  return (
    <div className={layout.summary}>
      <dl className={layout.totals}>
        <div><dt>Należności</dt><dd>{formatRentalPrice(amount)}</dd></div>
        <div><dt>Potwierdzono</dt><dd>{formatRentalPrice(confirmed)}</dd></div>
        <div><dt>Do zapłaty</dt><dd>{formatRentalPrice(outstanding)}</dd></div>
      </dl>
      <div className={layout.progress} role="img"
        aria-label={`Potwierdzono: ${formatRentalPrice(confirmed)}. Oczekuje na potwierdzenie: ${formatRentalPrice(pending)}. Do przelania: ${formatRentalPrice(transfer)}.`}>
        <span style={{ flexGrow: confirmed }} />
        <span style={{ flexGrow: pending }} />
        <span style={{ flexGrow: transfer }} />
      </div>
      {pending > 0 && (
        <dl className={layout.breakdown}>
          <div><dt>Oczekuje na potwierdzenie</dt><dd>{formatRentalPrice(pending)}</dd></div>
          <div><dt>Do przelania</dt><dd>{formatRentalPrice(transfer)}</dd></div>
        </dl>
      )}
    </div>
  );
}

export function TransferTitle({ title }: { title: string }) {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(title);
      setMessage("Skopiowano");
    } catch {
      setMessage("Zaznacz i skopiuj tytuł ręcznie.");
    }
  }
  return (
    <div className={layout.title}>
      <p>Tytuł przelewu: <strong>{title}</strong></p>
      <button type="button" className={layout.link} onClick={copy} onBlur={() => setMessage("")}>Kopiuj tytuł</button>
      <span className={styles.muted} role="status">{message}</span>
    </div>
  );
}

export default function PaymentDashboard({ today, first, last, months, overview, deposit, editor }: {
  today: string;
  first: string;
  last: string;
  months: Month[];
  overview: ReactNode;
  deposit: ReactNode;
  editor?: ComponentProps<typeof PaymentEditor>;
}) {
  const creator = useRef<EditorHandle>(null);
  const nearest = (value: string) => value < first ? first : value > last ? last : value;
  const [selected, setSelected] = useState(() => nearest(today.slice(0, 7)));
  const month = nearest(selected);
  const options = useMemo(() => monthOptions(first, last), [first, last]);
  const index = options.findIndex(({ value }) => value === month);
  const panels = months.some((item) => item.month === month) ? months :
    [...months, { month, amount: 0, confirmed: 0, pending: 0, rows: [] }];

  return (
    <div className={layout.dashboard}>
      <div className={layout.overview}>
        {overview}
        {editor && (
          <PaymentEditor {...editor} ref={creator} month={month} onSelectMonth={setSelected} />
        )}
      </div>
      {deposit}
      <div className={layout.navigation}>
        <button type="button" aria-label="Poprzedni miesiąc" disabled={index === 0}
          onClick={() => setSelected(options[index - 1].value)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
        </button>
        <select aria-label="Miesiąc płatności" value={month} onChange={(event) => setSelected(event.target.value)}>
          {options.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
        </select>
        <button type="button" aria-label="Następny miesiąc" disabled={index === options.length - 1}
          onClick={() => setSelected(options[index + 1].value)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
        </button>
      </div>
      {panels.map((item) => (
        <section key={item.month} data-payment-month={item.month} hidden={item.month !== month}>
          <MonthSummary {...item} />
          <ul>
            {categories.map((category) => {
              const rows = item.rows.filter((row) => row.category === category);
              const statement = category === "administrative" || category === "electricity";
              return (
                <Fragment key={category}>
                  {rows.map((row) => <Fragment key={row.id}>{row.content}</Fragment>)}
                  {statement && !rows.some((row) => row.charge) && (
                    <li className={layout.missing}>
                      <strong>{variableCategories[category]}</strong>
                      <span className={styles.muted}>Brak rozliczenia</span>
                      {editor && (
                        <button type="button" className={layout.link} onClick={() => creator.current?.open(category)}>
                          Dodaj rozliczenie
                        </button>
                      )}
                    </li>
                  )}
                  {category === "rent" && rows.length === 0 && (
                    <li className={layout.missing}><strong>Czynsz najmu</strong><span className={styles.muted}>Brak należności</span></li>
                  )}
                </Fragment>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
