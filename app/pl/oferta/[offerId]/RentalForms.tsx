"use client";

import { useActionState, createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import type { RentalService } from "../../../../lib/rental-services";
import formStyles from "./property-inquiry-form.module.css";
import styles from "./rental-portal.module.css";

type ActionState = { error?: string; ok?: boolean; notice?: string };
type Action = (previous: ActionState, fields: FormData) => Promise<ActionState>;

export type FormIdentity = { action: Action; tenancyId: string; initialSubmissionId: string };

function revealPortalSection(element: HTMLElement | null) {
  const selector = "details[data-portal-section]";
  let section = element?.closest<HTMLDetailsElement>(selector);
  while (section) {
    section.open = true;
    section = section.parentElement?.closest<HTMLDetailsElement>(selector);
  }
}

export function useRentalForm(action: Action, initialSubmissionId: string, clear?: () => void) {
  const [state, dispatch, pending] = useActionState(action, {});
  const formRef = useRef<HTMLFormElement>(null);
  const [submissionId, setSubmissionId] = useState(initialSubmissionId);
  const lastSuccess = useRef<ActionState>(undefined);

  useEffect(() => {
    if (pending || state.error || state.notice || state.ok) revealPortalSection(formRef.current);
  }, [pending, state]);

  useEffect(() => {
    if (!state.ok || lastSuccess.current === state) return;
    lastSuccess.current = state;
    clear?.();
    setSubmissionId(globalThis.crypto.randomUUID());
  }, [state, clear]);

  return { state, dispatch, submissionId, formRef, pending };
}

export function FormFields({ intent, tenancyId, submissionId }: { intent: string; tenancyId: string; submissionId: string }) {
  return (
    <>
      <input type="hidden" name="intent" value={intent} />
      <input type="hidden" name="tenancyId" value={tenancyId} />
      <input type="hidden" name="submissionId" value={submissionId} />
    </>
  );
}

export function SubmitButton({ children, primary = false }: { children: ReactNode; primary?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={primary ? formStyles.submit : styles.actionButton}>
      {pending ? "Zapisywanie…" : children}
    </button>
  );
}

export function Feedback({ state, success }: { state: ActionState; success?: string }) {
  if (state.error) return <p role="alert" className={formStyles.error}>{state.error}</p>;
  const message = state.notice ?? (state.ok ? success : undefined);
  return message ? <p role="status" className={formStyles.success}>{message}</p> : null;
}

export function RentalMutation({ action, intent, tenancyId, initialSubmissionId, recordId, children }: FormIdentity & {
  intent: "declare-payment" | "confirm-payment" | "renew" | "withdraw-renewal" | "resolve-repair" | "reopen-repair";
  recordId?: string;
  children: ReactNode;
}) {
  const { state, dispatch, submissionId, formRef } = useRentalForm(action, initialSubmissionId);
  return (
    <form className={styles.actionForm} action={dispatch} ref={formRef}>
      <FormFields intent={intent} tenancyId={tenancyId} submissionId={submissionId} />
      {recordId && <input type="hidden" name="recordId" value={recordId} />}
      <SubmitButton>{children}</SubmitButton>
      <Feedback state={state} />
    </form>
  );
}

export function RepairForm({ action, tenancyId, initialSubmissionId }: FormIdentity) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const { state, dispatch, submissionId, formRef } = useRentalForm(action, initialSubmissionId, () => {
    setTitle("");
    setDescription("");
  });

  return (
    <form className={`${formStyles.form} ${styles.formFields}`} action={dispatch} ref={formRef}>
      <FormFields intent="report-repair" tenancyId={tenancyId} submissionId={submissionId} />
      <label className={formStyles.field}>
        <span>Tytuł zgłoszenia</span>
        <input className={formStyles.control} name="title" maxLength={120} required value={title}
          onChange={(event) => setTitle(event.target.value)} />
      </label>
      <label className={formStyles.field}>
        <span>Opis usterki</span>
        <textarea className={formStyles.control} name="description" rows={3} maxLength={1200} required value={description}
          onChange={(event) => setDescription(event.target.value)} />
      </label>
      <div className={formStyles.actions}>
        <SubmitButton primary>Zgłoś usterkę</SubmitButton>
        <Feedback state={state} success="Usterka została zgłoszona." />
      </div>
    </form>
  );
}

type InquiryPicker = {
  formId: string;
  serviceId: string;
  open: boolean;
  focusVersion: number;
  choose: (serviceId: string) => void;
};

const InquiryContext = createContext<InquiryPicker | null>(null);

export function ServiceInquiryProvider({ formId, showInquiry, children }: {
  formId: string;
  showInquiry?: () => void;
  children: ReactNode;
}) {
  const [selection, setSelection] = useState({ serviceId: "", open: false, focusVersion: 0 });
  return (
    <InquiryContext.Provider value={{
      formId,
      ...selection,
      choose: (serviceId) => {
        showInquiry?.();
        setSelection(({ focusVersion }) => ({ serviceId, open: true, focusVersion: focusVersion + 1 }));
      },
    }}>
      {children}
    </InquiryContext.Provider>
  );
}

export function ServiceShortcut({ serviceId, serviceTitle, children }: { serviceId: string; serviceTitle?: string; children: string }) {
  const picker = useContext(InquiryContext);
  if (!picker) return null;
  return (
    <button type="button" className={styles.actionButton} aria-controls={picker.formId}
      aria-label={serviceTitle ? `${children} – ${serviceTitle}` : undefined}
      onClick={() => picker.choose(serviceId)}>
      {children}
    </button>
  );
}

export function ServiceInquiryForm({ action, tenancyId, initialSubmissionId, services }: FormIdentity & {
  services: Pick<RentalService, "id" | "title">[];
}) {
  const picker = useContext(InquiryContext);
  const selectionVersion = picker?.focusVersion;
  const requestedService = picker?.serviceId;
  const selectRef = useRef<HTMLSelectElement>(null);
  const [selectedService, setSelectedService] = useState<string>("");
  const [description, setDescription] = useState("");
  const { state, dispatch, submissionId, formRef } = useRentalForm(action, initialSubmissionId, () => setDescription(""));

  useEffect(() => {
    if (!selectionVersion) return;
    setSelectedService(requestedService ?? "");
    revealPortalSection(selectRef.current);
    selectRef.current?.focus();
  }, [requestedService, selectionVersion]);

  if (!picker) return null;

  return (
    <section id={picker.formId} className={styles.inquiry} hidden={!picker.open} aria-labelledby={`${picker.formId}-title`}>
      <h4 id={`${picker.formId}-title`}>Zapytaj o dodatkową usługę</h4>
      <p className={styles.intro}>Twoje zgłoszenie trafi wyłącznie do zespołu SERPAKOWSKI Nieruchomości. Nie będzie widoczne dla drugiej strony umowy najmu.</p>
      <p className={styles.intro}>Wysłanie zgłoszenia nie zobowiązuje do zakupu usługi.</p>
      <form className={`${formStyles.form} ${styles.formFields}`} action={dispatch} ref={formRef}>
        <FormFields intent="request-service" tenancyId={tenancyId} submissionId={submissionId} />
        <label className={formStyles.field}>
          <span>Wybierz usługę</span>
          <select ref={selectRef} className={formStyles.control} name="serviceId" required value={selectedService}
            onChange={(event) => setSelectedService(event.target.value)}>
            <option value="" disabled>Wybierz usługę</option>
            {services.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
          </select>
        </label>
        <label className={formStyles.field}>
          <span>Opisz krótko swoje potrzeby</span>
          <textarea className={formStyles.control} name="description" rows={3} maxLength={1200} required
            placeholder="Napisz, w czym możemy Ci pomóc..." value={description}
            onChange={(event) => setDescription(event.target.value)} />
        </label>
        <div className={formStyles.actions}>
          <SubmitButton primary>Wyślij zgłoszenie</SubmitButton>
          <Feedback state={state} success="Dziękujemy za zgłoszenie. Nasz zespół skontaktuje się z Tobą." />
        </div>
      </form>
    </section>
  );
}
