"use client";

import { useState, type FormEvent } from "react";
import { billingPeriod, isVariableCategory, requiresStatement, transferTitle, variableCategories, type VariableCategory } from "../../lib/rental-payments";
import { homeRentalDemoData } from "./home-rental-demo-data";
import PortalSection from "./oferta/[offerId]/PortalSection";
import layout from "./oferta/[offerId]/payment-forms.module.css";
import fields from "./oferta/[offerId]/property-inquiry-form.module.css";
import styles from "./oferta/[offerId]/rental-portal.module.css";
import { DemoDate, formatZloty } from "./owner-demo/DemoOwnerContent";

export const demoTenancy = {
  startsOn: homeRentalDemoData.rental.moveInOn,
  handedOverOn: homeRentalDemoData.rental.handoverOn,
  endsOn: "2027-11-30",
  rent: 4800,
  adminFee: 650,
  deposit: 4800,
};
const today = "2027-01-05";
const categories = { ...variableCategories, rent: "Czynsz najmu", deposit: "Kaucja" };

type Payment = {
  category: keyof typeof categories;
  amountGrosz: number;
  dueOn: string;
  periodFrom?: string;
  periodTo?: string;
  transactions: { action: "declare" | "confirm"; amountGrosz: number; at: string }[];
};

const samplePayments: Payment[] = [
  {
    category: "deposit", amountGrosz: demoTenancy.deposit * 100, dueOn: demoTenancy.handedOverOn,
    transactions: [
      { action: "declare", amountGrosz: demoTenancy.deposit * 100, at: demoTenancy.handedOverOn },
      { action: "confirm", amountGrosz: demoTenancy.deposit * 100, at: demoTenancy.handedOverOn },
    ],
  },
  {
    category: "rent", amountGrosz: demoTenancy.rent * 100, dueOn: "2027-01-10",
    transactions: [
      { action: "declare", amountGrosz: 300000, at: "2027-01-02" },
      { action: "confirm", amountGrosz: 300000, at: "2027-01-03" },
      { action: "declare", amountGrosz: 180000, at: "2027-01-05" },
    ],
  },
  {
    category: "administrative", amountGrosz: demoTenancy.adminFee * 100, dueOn: "2027-01-10", periodFrom: "2027-01",
    transactions: [{ action: "declare", amountGrosz: 65000, at: today }],
  },
  {
    category: "electricity", amountGrosz: 14280, dueOn: "2027-01-10", periodFrom: "2026-12-01", periodTo: "2026-12-31",
    transactions: [],
  },
];

function price(grosz: number) {
  return formatZloty(grosz / 100);
}

function readAmount(form: FormData) {
  const value = String(form.get("amountPln")).replace(",", ".");
  return /^\d{1,8}(\.\d{1,2})?$/.test(value) ? Math.round(Number(value) * 100) : 0;
}

function AmountField({ maxGrosz }: { maxGrosz?: number }) {
  return (
    <label className={fields.field}>
      <span>Kwota (PLN)</span>
      <input className={fields.control} name="amountPln" inputMode="decimal" placeholder="0,00" required
        defaultValue={maxGrosz && (maxGrosz / 100).toFixed(2).replace(".", ",")} />
    </label>
  );
}

function AddPayment({ payments, onAdd }: { payments: Payment[]; onAdd: (payment: Payment) => void }) {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<VariableCategory>("administrative");
  const [message, setMessage] = useState("");
  const electricity = category === "electricity";
  const { startsOn, endsOn } = demoTenancy;

  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const amountGrosz = readAmount(form);
    const periodFrom = String(form.get("periodFrom"));
    const periodTo = String(form.get("periodTo") ?? "");
    const dueOn = String(form.get("dueOn"));
    if (!amountGrosz) return setMessage("Wpisz dodatnią kwotę z dokładnością do grosza.");
    if (electricity && periodTo < periodFrom) return setMessage("Sprawdź daty okresu rozliczeniowego.");
    if (payments.some((p) => p.category === category && p.periodFrom &&
      p.periodFrom <= (periodTo || periodFrom) && periodFrom <= (p.periodTo || p.periodFrom))) {
      return setMessage("Ten okres jest już uwzględniony w harmonogramie.");
    }
    onAdd({ category, amountGrosz, dueOn, periodFrom, periodTo, transactions: [] });
    setOpen(false);
    setMessage("Dodano pozycję do harmonogramu na tej stronie.");
  }

  return (
    <div>
      <button type="button" className={styles.actionButton} aria-expanded={open} aria-controls="owner-demo-widget-editor"
        onClick={() => { setOpen(!open); setMessage(""); }}>
        {open ? "Zwiń formularz" : "Dodaj płatność"}
      </button>
      {open && (
        <form id="owner-demo-widget-editor" className={`${fields.form} ${fields.compact}`} onSubmit={add}>
          <div className={layout.grid}>
            <label className={fields.field}>
              <span>Rodzaj płatności</span>
              <select className={fields.control} value={category} onChange={(event) => {
                setCategory(event.target.value as VariableCategory);
                setMessage("");
              }}>
                {Object.entries(variableCategories).map(([code, label]) => <option key={code} value={code}>{label}</option>)}
              </select>
            </label>
            <label className={fields.field}>
              <span>Okres rozliczeniowy{electricity && " od"}</span>
              <input key={category} className={fields.control} type={electricity ? "date" : "month"} name="periodFrom" required
                min={electricity ? startsOn : startsOn.slice(0, 7)} max={electricity ? endsOn : endsOn.slice(0, 7)}
                defaultValue={electricity ? "2027-01-01" : "2027-02"} />
            </label>
            {electricity && (
              <label className={fields.field}>
                <span>Okres rozliczeniowy do</span>
                <input className={fields.control} type="date" name="periodTo" required min={startsOn} max={endsOn} defaultValue="2027-01-31" />
              </label>
            )}
            <AmountField />
            <label className={fields.field}>
              <span>Termin płatności</span>
              <input className={fields.control} type="date" name="dueOn" required min={startsOn} defaultValue="2027-02-10" />
            </label>
            {requiresStatement(category, "charge") ? (
              <p className={styles.muted}>Podgląd rozliczenia pojawi się przy tej opłacie.</p>
            ) : (
              <label className={layout.wide}>
                <input type="checkbox" required /> Potwierdzam, że strony odrębnie uzgodniły tę opłatę.
              </label>
            )}
          </div>
          <button type="submit" className={fields.submit}>Zapisz płatność</button>
        </form>
      )}
      {message && <p role="status" className={open ? fields.error : fields.success}>{message}</p>}
    </div>
  );
}

function ConfirmPayment({ maxGrosz, onConfirm }: { maxGrosz: number; onConfirm: (amount: number) => void }) {
  const [error, setError] = useState(false);
  return (
    <form className={styles.actionForm} onSubmit={(event) => {
      event.preventDefault();
      const amount = readAmount(new FormData(event.currentTarget));
      if (!amount || amount > maxGrosz) return setError(true);
      onConfirm(amount);
    }}>
      <p className={styles.muted}>Wpisz kwotę do odnotowania w harmonogramie (do {price(maxGrosz)}).</p>
      <div className={layout.receipt}>
        <AmountField maxGrosz={maxGrosz} />
        <button type="submit" className={styles.actionButton}>Oznacz wpłatę w harmonogramie</button>
      </div>
      {error && <p role="alert" className={fields.error}>Wpisz dodatnią kwotę do {price(maxGrosz)} z dokładnością do grosza.</p>}
    </form>
  );
}

function balance(payment: Payment) {
  let declared = 0;
  let confirmed = 0;
  for (const entry of payment.transactions) {
    if (entry.action === "declare") declared += entry.amountGrosz;
    else confirmed += entry.amountGrosz;
  }
  return { ...payment, declared, confirmed, pending: declared - confirmed, remaining: payment.amountGrosz - confirmed };
}

export function useHomeRentalPayments() {
  const [payments, setPayments] = useState(samplePayments);
  const schedule = payments.map(balance);
  const upcoming = schedule.find(({ remaining, dueOn }) => remaining > 0 && dueOn >= today);
  const nextOutstanding = schedule.find(({ remaining }) => remaining > 0);
  return { payments, setPayments, schedule, upcoming, nextOutstanding };
}

export function HomeRentalPayments({ payments, setPayments, schedule, upcoming }: ReturnType<typeof useHomeRentalPayments>) {
  const receipts = schedule.flatMap(({ transactions }) => transactions.filter(({ action }) => action === "confirm"));
  const total = receipts.reduce((sum, entry) => sum + entry.amountGrosz, 0);

  function confirm(index: number, amountGrosz: number) {
    setPayments((current) => current.map((payment, i) => i !== index ? payment : {
      ...payment, transactions: [...payment.transactions, { action: "confirm", amountGrosz, at: today }],
    }));
  }

  return (
    <PortalSection id="owner-demo-widget-payments" title="Harmonogram płatności" icon="payments" headingLevel={5}>
      <p className={styles.intro}>Stan na <DemoDate value={today} />. Zmiany w harmonogramie znikną po odświeżeniu strony.</p>
      <AddPayment payments={payments} onAdd={(payment) =>
        setPayments((current) => [...current, payment].sort((a, b) => a.dueOn.localeCompare(b.dueOn)))} />
      <dl className={styles.summary} aria-live="polite">
        <div><dt>Wpłaty potwierdzone</dt><dd>{receipts.length} · {price(total)}</dd></div>
        <div>
          <dt>Najbliższy termin płatności</dt>
          <dd>{upcoming ? <><DemoDate value={upcoming.dueOn} /> · {price(upcoming.remaining)}</> : "Brak"}</dd>
        </div>
      </dl>
      <ul className={styles.list}>
        {schedule.map(({ category, amountGrosz, dueOn, periodFrom, periodTo = "", declared, confirmed, pending, remaining, transactions }, index) => {
          const period = periodFrom && billingPeriod(periodFrom, periodTo);
          const title = periodFrom && isVariableCategory(category) ? transferTitle(category, periodFrom, periodTo, "charge")
            : category === "rent" ? `CZYNSZ NAJMU ZA ${billingPeriod(dueOn.slice(0, 7), "")}` : "";
          return (
            <li className={styles.entry} key={`${category}-${periodFrom ?? dueOn}`}>
              <div className={styles.entryHeader}>
                <strong>{categories[category]}</strong>
                <span className={styles.amount}>{price(amountGrosz)}</span>
              </div>
              <p className={styles.muted}>
                {period && <>Okres rozliczeniowy {period} · </>}Termin płatności <DemoDate value={dueOn} />
              </p>
              {requiresStatement(category, "charge") && (
                <details>
                  <summary className={styles.referenceLink}>Dokument rozliczeniowy</summary>
                  <div className={styles.callout}>
                    <strong>Rozliczenie · {categories[category]}</strong>
                    <p>Okres rozliczeniowy {period}</p>
                    <p>Należność · {price(amountGrosz)}</p>
                  </div>
                </details>
              )}
              {title && <p>Tytuł przelewu: <strong>{title}</strong></p>}
              <div className={styles.badges}>
                <span className={styles.badge} data-tone={!remaining ? "positive" : undefined}>
                  {!remaining ? "Opłacono" : pending ? "Oczekuje na potwierdzenie" : "Oczekuje na płatność"}
                </span>
                {remaining > 0 && dueOn < today && <span className={styles.badge} data-tone="due">Termin płatności minął</span>}
              </div>
              <dl className={styles.facts}>
                <div><dt>Należność</dt><dd>{price(amountGrosz)}</dd></div>
                <div><dt>Zadeklarowano</dt><dd>{price(declared)}</dd></div>
                <div><dt>Potwierdzono</dt><dd>{price(confirmed)}</dd></div>
                <div><dt>Pozostało do zapłaty</dt><dd>{price(remaining)}</dd></div>
              </dl>
              {transactions.map(({ action, amountGrosz, at }, i) => (
                <p className={styles.muted} key={i}>
                  {action === "declare" ? "Deklaracja najemcy" : "Potwierdzenie właściciela"} · {price(amountGrosz)} · <DemoDate value={at} />
                </p>
              ))}
              {pending > 0 && <ConfirmPayment key={pending} maxGrosz={pending} onConfirm={(amount) => confirm(index, amount)} />}
            </li>
          );
        })}
      </ul>
    </PortalSection>
  );
}
