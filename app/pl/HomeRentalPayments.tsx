"use client";

import { useState, type FormEvent } from "react";
import { isVariableCategory, requiresStatement, variableCategories, type VariableCategory } from "../../lib/rental-payments";
import { homeRentalDemoData } from "./home-rental-demo-data";
import { homeRentalPaymentCopy } from "./home-rental-payments-copy";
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
const variableCategoryCodes = Object.keys(variableCategories) as VariableCategory[];
type PaymentLocale = keyof typeof homeRentalPaymentCopy;
type PaymentCopy = (typeof homeRentalPaymentCopy)[PaymentLocale];

type Payment = {
  category: keyof PaymentCopy["categories"];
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

function readAmount(form: FormData) {
  const value = String(form.get("amountPln")).replace(",", ".");
  return /^\d{1,8}(\.\d{1,2})?$/.test(value) ? Math.round(Number(value) * 100) : 0;
}

function AmountField({ copy, maxGrosz }: { copy: PaymentCopy; maxGrosz?: number }) {
  return (
    <label className={fields.field}>
      <span>{copy.amount}</span>
      <input className={fields.control} name="amountPln" inputMode="decimal" placeholder={`0${copy.decimalSeparator}00`} required
        defaultValue={maxGrosz && (maxGrosz / 100).toFixed(2).replace(".", copy.decimalSeparator)} />
    </label>
  );
}

function AddPayment({ copy, payments, onAdd }: { copy: PaymentCopy; payments: Payment[]; onAdd: (payment: Payment) => void }) {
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
    if (!amountGrosz) return setMessage(copy.invalidAmount);
    if (electricity && periodTo < periodFrom) return setMessage(copy.invalidPeriod);
    if (payments.some((p) => p.category === category && p.periodFrom &&
      p.periodFrom <= (periodTo || periodFrom) && periodFrom <= (p.periodTo || p.periodFrom))) {
      return setMessage(copy.duplicatePeriod);
    }
    onAdd({ category, amountGrosz, dueOn, periodFrom, periodTo, transactions: [] });
    setOpen(false);
    setMessage(copy.paymentAdded);
  }

  return (
    <div>
      <button type="button" className={styles.actionButton} aria-expanded={open} aria-controls="owner-demo-widget-editor"
        onClick={() => { setOpen(!open); setMessage(""); }}>
        {open ? copy.closeForm : copy.addPayment}
      </button>
      {open && (
        <form id="owner-demo-widget-editor" className={`${fields.form} ${fields.compact}`} onSubmit={add}>
          <div className={layout.grid}>
            <label className={fields.field}>
              <span>{copy.category}</span>
              <select className={fields.control} value={category} onChange={(event) => {
                setCategory(event.target.value as VariableCategory);
                setMessage("");
              }}>
                {variableCategoryCodes.map((code) => <option key={code} value={code}>{copy.categories[code]}</option>)}
              </select>
            </label>
            <label className={fields.field}>
              <span>{electricity ? copy.periodStart : copy.period}</span>
              <input key={category} className={fields.control} type={electricity ? "date" : "month"} name="periodFrom" required
                min={electricity ? startsOn : startsOn.slice(0, 7)} max={electricity ? endsOn : endsOn.slice(0, 7)}
                defaultValue={electricity ? "2027-01-01" : "2027-02"} />
            </label>
            {electricity && (
              <label className={fields.field}>
                <span>{copy.periodEnd}</span>
                <input className={fields.control} type="date" name="periodTo" required min={startsOn} max={endsOn} defaultValue="2027-01-31" />
              </label>
            )}
            <AmountField copy={copy} />
            <label className={fields.field}>
              <span>{copy.deadline}</span>
              <input className={fields.control} type="date" name="dueOn" required min={startsOn} defaultValue="2027-02-10" />
            </label>
            {requiresStatement(category, "charge") ? (
              <p className={styles.muted}>{copy.statementAvailable}</p>
            ) : (
              <label className={layout.wide}>
                <input type="checkbox" required /> {copy.acceptCharge}
              </label>
            )}
          </div>
          <button type="submit" className={fields.submit}>{copy.savePayment}</button>
        </form>
      )}
      {message && <p role="status" className={open ? fields.error : fields.success}>{message}</p>}
    </div>
  );
}

function ConfirmPayment({ copy, maxGrosz, maxAmount, onConfirm }: {
  copy: PaymentCopy; maxGrosz: number; maxAmount: string; onConfirm: (amount: number) => void;
}) {
  const [error, setError] = useState(false);
  return (
    <form className={styles.actionForm} onSubmit={(event) => {
      event.preventDefault();
      const amount = readAmount(new FormData(event.currentTarget));
      if (!amount || amount > maxGrosz) return setError(true);
      onConfirm(amount);
    }}>
      <p className={styles.muted}>{copy.confirmPrompt(maxAmount)}</p>
      <div className={layout.receipt}>
        <AmountField copy={copy} maxGrosz={maxGrosz} />
        <button type="submit" className={styles.actionButton}>{copy.confirmPayment}</button>
      </div>
      {error && <p role="alert" className={fields.error}>{copy.invalidConfirmation(maxAmount)}</p>}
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

export function HomeRentalPayments({ payments, setPayments, schedule, upcoming, locale = "pl" }:
  ReturnType<typeof useHomeRentalPayments> & { locale?: PaymentLocale }) {
  const copy = homeRentalPaymentCopy[locale];
  const receipts = schedule.flatMap(({ transactions }) => transactions.filter(({ action }) => action === "confirm"));
  const total = receipts.reduce((sum, entry) => sum + entry.amountGrosz, 0);
  const price = (grosz: number) => formatZloty(grosz / 100, locale);

  function confirm(index: number, amountGrosz: number) {
    setPayments((current) => current.map((payment, i) => i !== index ? payment : {
      ...payment, transactions: [...payment.transactions, { action: "confirm", amountGrosz, at: today }],
    }));
  }

  return (
    <PortalSection id="owner-demo-widget-payments" title={copy.heading} icon="payments" headingLevel={5}>
      <p className={styles.intro}>{copy.asOf} <DemoDate value={today} locale={locale} />. {copy.localChanges}</p>
      <AddPayment copy={copy} payments={payments} onAdd={(payment) =>
        setPayments((current) => [...current, payment].sort((a, b) => a.dueOn.localeCompare(b.dueOn)))} />
      <dl className={styles.summary} aria-live="polite">
        <div><dt>{copy.confirmedPayments}</dt><dd>{receipts.length} · {price(total)}</dd></div>
        <div>
          <dt>{copy.nextDeadline}</dt>
          <dd>{upcoming ? <><DemoDate value={upcoming.dueOn} locale={locale} /> · {price(upcoming.remaining)}</> : copy.noDeadline}</dd>
        </div>
      </dl>
      <ul className={styles.list}>
        {schedule.map(({ category, amountGrosz, dueOn, periodFrom, periodTo = "", declared, confirmed, pending, remaining, transactions }, index) => {
          const period = periodFrom && copy.billingPeriod(periodFrom, periodTo);
          const title = periodFrom && isVariableCategory(category) ? copy.variableTransferTitle(category, periodFrom, periodTo)
            : category === "rent" ? copy.rentTransferTitle(dueOn.slice(0, 7)) : "";
          return (
            <li className={styles.entry} key={`${category}-${periodFrom ?? dueOn}`}>
              <div className={styles.entryHeader}>
                <strong>{copy.categories[category]}</strong>
                <span className={styles.amount}>{price(amountGrosz)}</span>
              </div>
              <p className={styles.muted}>
                {period && <>{copy.period} {period} · </>}{copy.deadline} <DemoDate value={dueOn} locale={locale} />
              </p>
              {requiresStatement(category, "charge") && (
                <details>
                  <summary className={styles.referenceLink}>{copy.statement}</summary>
                  <div className={styles.callout}>
                    <strong>{copy.statementHeading} · {copy.categories[category]}</strong>
                    <p>{copy.period} {period}</p>
                    <p>{copy.due} · {price(amountGrosz)}</p>
                  </div>
                </details>
              )}
              {title && <p>{copy.transferTitle}: <strong>{title}</strong></p>}
              <div className={styles.badges}>
                <span className={styles.badge} data-tone={!remaining ? "positive" : undefined}>
                  {!remaining ? copy.paid : pending ? copy.pendingConfirmation : copy.pendingPayment}
                </span>
                {remaining > 0 && dueOn < today && <span className={styles.badge} data-tone="due">{copy.overdue}</span>}
              </div>
              <dl className={styles.facts}>
                <div><dt>{copy.due}</dt><dd>{price(amountGrosz)}</dd></div>
                <div><dt>{copy.declared}</dt><dd>{price(declared)}</dd></div>
                <div><dt>{copy.confirmed}</dt><dd>{price(confirmed)}</dd></div>
                <div><dt>{copy.outstanding}</dt><dd>{price(remaining)}</dd></div>
              </dl>
              {transactions.map(({ action, amountGrosz, at }, i) => (
                <p className={styles.muted} key={i}>
                  {action === "declare" ? copy.tenantDeclaration : copy.ownerConfirmation} · {price(amountGrosz)} · <DemoDate value={at} locale={locale} />
                </p>
              ))}
              {pending > 0 && <ConfirmPayment key={pending} copy={copy} maxGrosz={pending} maxAmount={price(pending)}
                onConfirm={(amount) => confirm(index, amount)} />}
            </li>
          );
        })}
      </ul>
    </PortalSection>
  );
}
