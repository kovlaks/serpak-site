"use client";

import { useId, useImperativeHandle, useRef, useState, type Ref } from "react";
import type { RentalPayment } from "../../../../lib/rental-data";
import { billingPeriod, isVariableCategory, requiresStatement, transferTitle, variableCategories, type PaymentKind, type VariableCategory } from "../../../../lib/rental-payments";
import { Feedback, FormFields, SubmitButton, useRentalForm, type FormIdentity } from "./RentalForms";
import styles from "./rental-portal.module.css";
import fields from "./property-inquiry-form.module.css";
import layout from "./payment-forms.module.css";

function pln(grosz: number) {
  const digits = String(grosz).padStart(3, "0");
  return `${digits.slice(0, -2)},${digits.slice(-2)}`;
}

function AmountField({ value, onChange, disabled }: { value: string; onChange: (value: string) => void; disabled?: boolean }) {
  return (
    <label className={fields.field}>
      <span>Kwota (PLN)</span>
      <input className={fields.control} name="amountPln" inputMode="decimal" placeholder="0,00" required
        pattern="[0-9]{1,8}([.,][0-9]{1,2})?" title="Wpisz kwotę z dokładnością do grosza, np. 120,50."
        value={value} onChange={(event) => onChange(event.target.value)} disabled={disabled} />
    </label>
  );
}

function RecordFields({ id, version }: { id: string; version: string }) {
  return (
    <>
      <input type="hidden" name="recordId" value={id} />
      <input type="hidden" name="version" value={version} />
    </>
  );
}

export function PaymentAmountForm({ action, tenancyId, initialSubmissionId, intent, recordId, version, maxGrosz }: FormIdentity & {
  intent: "declare-payment" | "confirm-payment";
  recordId: string;
  version: string;
  maxGrosz: number;
}) {
  const [amount, setAmount] = useState(pln(maxGrosz));
  const { state, dispatch, submissionId, formRef, pending } = useRentalForm(action, initialSubmissionId);
  const declaration = intent === "declare-payment";
  return (
    <form className={styles.actionForm} action={dispatch} ref={formRef}>
      <FormFields intent={intent} tenancyId={tenancyId} submissionId={submissionId} />
      <RecordFields id={recordId} version={version} />
      <p className={styles.muted}>
        {declaration ? "Wpisz kwotę wysłanego przelewu" : "Potwierdź wyłącznie kwotę, która wpłynęła na konto"}
        {" "}(do {pln(maxGrosz)} zł).
      </p>
      <div className={layout.receipt}>
        <AmountField value={amount} onChange={setAmount} disabled={pending} />
        <SubmitButton>{declaration ? "Oznacz płatność jako wysłaną" : "Potwierdź otrzymanie wpłaty"}</SubmitButton>
      </div>
      <Feedback state={state} success={declaration ? "Zapisano deklarację wpłaty." : "Potwierdzono wpływ."} />
    </form>
  );
}

export type EditorHandle = { open: (category: "administrative" | "electricity") => void };

type EditorProps = FormIdentity & {
  ref?: Ref<EditorHandle>;
  month?: string;
  onSelectMonth?: (month: string) => void;
  payment?: RentalPayment;
  today: string;
  startsOn?: string;
  endsOn?: string;
  utilitiesFrom?: string;
  paymentDay?: number;
};

function initialDraft(month: string, payment?: RentalPayment) {
  const { variable } = payment ?? {};
  const category: VariableCategory = isVariableCategory(payment?.category) ? payment.category : "administrative";
  const kind: PaymentKind = variable?.kind ?? "charge";
  return {
    category,
    kind,
    periodFrom: variable?.periodFrom ?? month,
    periodTo: variable?.periodTo ?? "",
    amount: payment ? pln(payment.amountGrosz) : "",
    dueOn: payment?.dueOn,
    documentUrl: variable?.documentUrl ?? "",
    reference: variable?.reference ?? "",
    agreed: false,
    reason: "",
  };
}

// For a bill, suggest the first contractual deadline on or after the last day of the period.
function suggestedDueOn(period: string, day?: number) {
  if (!day || !period) return "";
  const month = new Date(`${period.slice(0, 7)}-01T00:00:00Z`);
  if (!Number.isFinite(month.getTime())) return "";
  if (Number(period.slice(8)) > day) month.setUTCMonth(month.getUTCMonth() + 1);
  month.setUTCMonth(month.getUTCMonth() + 1, 0);
  month.setUTCDate(Math.min(day, month.getUTCDate()));
  return month.toISOString().slice(0, 10);
}

function ReasonField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className={fields.field}>
      <span>{label}</span>
      <input className={fields.control} name="reason" maxLength={300} required value={value}
        onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function CancelPaymentForm({ action, tenancyId, initialSubmissionId, payment }: FormIdentity & { payment: RentalPayment }) {
  const [reason, setReason] = useState("");
  const { state, dispatch, submissionId, formRef } = useRentalForm(action, initialSubmissionId);
  return (
    <form className={`${fields.form} ${fields.compact} ${styles.formFields}`} action={dispatch} ref={formRef}>
      <FormFields intent="cancel-payment" tenancyId={tenancyId} submissionId={submissionId} />
      <RecordFields id={payment.id} version={payment.version} />
      <ReasonField label="Powód anulowania" value={reason} onChange={setReason} />
      <SubmitButton>Potwierdź anulowanie</SubmitButton>
      <Feedback state={state} success="Anulowano pozycję." />
    </form>
  );
}

export function PaymentEditor({ payment, today, startsOn, endsOn, utilitiesFrom, paymentDay,
  ref, month = today.slice(0, 7), onSelectMonth, ...identity }: EditorProps) {
  const id = useId();
  const [panel, setPanel] = useState<"editor" | "cancel" | null>(null);
  const draftMonth = useRef(month);
  const [draft, setDraft] = useState(() => initialDraft(month, payment));
  const [showSuccess, setShowSuccess] = useState(true);
  const [createdMonth, setCreatedMonth] = useState("");
  const { state, dispatch, submissionId, formRef, pending } = useRentalForm(identity.action, identity.initialSubmissionId, () => {
    if (!payment) setCreatedMonth(dueOn.slice(0, 7));
    draftMonth.current = month;
    setDraft(initialDraft(month, payment));
    setPanel(null);
    setShowSuccess(true);
  });
  const { category, kind, periodFrom, periodTo, amount, documentUrl, reference, agreed, reason } = draft;
  const electricity = category === "electricity";
  const credit = kind === "credit";
  const earliest = electricity || (category === "administrative" && kind !== "charge") ? utilitiesFrom ?? startsOn : startsOn;
  const requiresDocument = requiresStatement(category, kind);
  const dueOn = draft.dueOn ?? (credit ? today : suggestedDueOn(electricity ? periodTo : periodFrom, paymentDay));

  function periodFor(category: VariableCategory) {
    if (category !== "electricity") return { periodFrom: month, periodTo: "" };
    const start = utilitiesFrom ?? startsOn;
    const end = suggestedDueOn(month, 31);
    return {
      periodFrom: start?.startsWith(month) ? start : `${month}-01`,
      periodTo: endsOn?.startsWith(month) ? endsOn : end,
    };
  }

  useImperativeHandle(ref, () => ({
    open(category) {
      if (pending) return;
      draftMonth.current = month;
      setDraft({ ...initialDraft(month), category, ...periodFor(category) });
      setShowSuccess(false);
      setPanel("editor");
      requestAnimationFrame(() => formRef.current?.querySelector("select")?.focus());
    },
  }));

  return (
    <div className={payment ? undefined : layout.creator}>
      <div className={styles.badges}>
        <button type="button" className={styles.actionButton} aria-controls={id} aria-expanded={panel === "editor"} disabled={pending}
          onClick={() => {
            if (!payment && !panel && draftMonth.current !== month) {
              draftMonth.current = month;
              setDraft(initialDraft(month));
            }
            setShowSuccess(false);
            setPanel(panel === "editor" ? null : "editor");
          }}>
          {panel === "editor" ? "Zwiń formularz" : payment ? "Popraw pozycję" : "Dodaj płatność"}
        </button>
        {payment && (
          <button type="button" className={styles.actionButton} aria-controls={`${id}-cancel`} aria-expanded={panel === "cancel"}
            disabled={pending} onClick={() => setPanel(panel === "cancel" ? null : "cancel")}>
            {panel === "cancel" ? "Wróć" : "Anuluj pozycję"}
          </button>
        )}
      </div>
      {showSuccess && state.ok && (
        <div className={styles.badges}>
          <Feedback state={state} success={payment ? "Zapisano korektę." : "Dodano płatność do harmonogramu."} />
          {onSelectMonth && createdMonth && createdMonth !== month && (
            <button type="button" className={styles.actionButton} onClick={() => onSelectMonth(createdMonth)}>
              Pokaż płatność · {billingPeriod(createdMonth, "")}
            </button>
          )}
        </div>
      )}
      {payment && (
        <div id={`${id}-cancel`} hidden={panel !== "cancel"}>
          <CancelPaymentForm {...identity} payment={payment} />
        </div>
      )}
      <div id={id} hidden={panel !== "editor"}>
        <form className={`${fields.form} ${fields.compact} ${styles.formFields}`} action={dispatch} ref={formRef}>
          <FormFields intent={payment ? "edit-payment" : "create-payment"} tenancyId={identity.tenancyId} submissionId={submissionId} />
          {payment && <RecordFields id={payment.id} version={payment.version} />}
          <fieldset className={layout.grid} disabled={pending}>
            <label className={fields.field}>
              <span>Rodzaj płatności</span>
              <select className={fields.control} name="category" value={category}
                onChange={(event) => {
                  const next = event.target.value as VariableCategory;
                  const changePeriod = (next === "electricity") !== electricity;
                  setDraft({ ...draft, category: next, agreed: false,
                    ...(changePeriod ? { ...periodFor(next), dueOn: undefined } : {}) });
                }}>
                {Object.entries(variableCategories).map(([code, label]) => <option key={code} value={code}>{label}</option>)}
              </select>
            </label>
            <label className={fields.field}>
              <span>Rodzaj rozliczenia</span>
              <select className={fields.control} name="kind" value={kind}
                onChange={(event) => setDraft({ ...draft, kind: event.target.value as PaymentKind, dueOn: undefined })}>
                <option value="charge">Opłata</option>
                <option value="supplement">Dopłata</option>
                <option value="credit">Nadpłata</option>
              </select>
            </label>
            {category === "administrative" && <p className={styles.muted}>Uwzględnij zaliczki na wodę tylko raz, w opłatach administracyjnych.</p>}
            {(electricity || category === "administrative") && utilitiesFrom &&
              <p className={styles.muted}>Zużycie wody i energii rozliczaj od {utilitiesFrom.split("-").reverse().join(".")} na podstawie otrzymanych rozliczeń.</p>}
            {credit && <p className={styles.muted}>Nadpłata jest zapisem księgowym. Nie potwierdza zwrotu pieniędzy ani nie zmniejsza innych należności.</p>}
            <label className={fields.field}>
              <span>Okres rozliczeniowy{electricity && " od"}</span>
              <input className={fields.control} type={electricity ? "date" : "month"} name="periodFrom" required
                min={electricity ? earliest : earliest?.slice(0, 7)} max={electricity ? endsOn : endsOn?.slice(0, 7)}
                placeholder={electricity ? "RRRR-MM-DD" : "RRRR-MM"} value={periodFrom}
                onChange={(event) => setDraft({ ...draft, periodFrom: event.target.value })} />
            </label>
            {electricity && (
              <label className={fields.field}>
                <span>Okres rozliczeniowy do</span>
                <input className={fields.control} type="date" name="periodTo" min={periodFrom || utilitiesFrom || startsOn} max={endsOn}
                  required value={periodTo} onChange={(event) => setDraft({ ...draft, periodTo: event.target.value })} />
              </label>
            )}
            <AmountField value={amount} onChange={(value) => setDraft({ ...draft, amount: value })} />
            <label className={fields.field}>
              <span>{credit ? "Data rozliczenia" : "Termin płatności"}</span>
              <input className={fields.control} type="date" name="dueOn" required min={earliest} value={dueOn}
                onChange={(event) => setDraft({ ...draft, dueOn: event.target.value })} />
            </label>
            {kind !== "charge" && (
              <label className={fields.field}>
                <span>Numer rozliczenia lub faktury</span>
                <input className={fields.control} name="reference" required maxLength={80} value={reference}
                  onChange={(event) => setDraft({ ...draft, reference: event.target.value })} />
              </label>
            )}
            <label className={`${fields.field} ${layout.wide}`}>
              <span>Dokument rozliczeniowy{!requiresDocument && " (opcjonalnie)"}</span>
              <input className={fields.control} type="url" name="documentUrl" maxLength={2048} required={requiresDocument}
                placeholder="https://drive.google.com/file/d/…/view" value={documentUrl}
                onChange={(event) => setDraft({ ...draft, documentUrl: event.target.value })} />
              <span className={styles.muted}>Wklej link do pliku na Dysku Google. Ustaw dostęp ogólny na „Ograniczony” i przyznaj uprawnionym najemcom dostęp do odczytu. Portal nie zmienia uprawnień.</span>
            </label>
            {!credit && (
              <label className={`${fields.field} ${layout.wide}`}>
                <span>Tytuł przelewu</span>
                <output className={styles.amount}>
                  {periodFrom && (!electricity || periodTo) ? transferTitle(category, periodFrom, periodTo, kind) : "Wybierz okres rozliczeniowy"}
                </output>
              </label>
            )}
            {(category === "internet" || category === "other") && (
              <label className={layout.wide}>
                <input type="checkbox" name="agreed" value="yes" required checked={agreed}
                  onChange={(event) => setDraft({ ...draft, agreed: event.target.checked })} />
                {" "}Potwierdzam, że strony odrębnie uzgodniły tę opłatę.
              </label>
            )}
            {payment && <ReasonField label="Powód korekty" value={reason} onChange={(value) => setDraft({ ...draft, reason: value })} />}
          </fieldset>
          <div className={fields.actions}>
            <SubmitButton primary>{payment ? "Zapisz korektę" : credit ? "Zapisz nadpłatę" : "Zapisz płatność"}</SubmitButton>
            {state.error && <Feedback state={state} />}
          </div>
        </form>
      </div>
    </div>
  );
}
