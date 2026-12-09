"use client";

import { useActionState, useEffect, useState, type FormEvent } from "react";
import { useFormStatus } from "react-dom";
import { ownerDemoPath } from "../../owner-demo/path";
import styles from "./property-access.module.css";

export type SignInAction = (previousError: string | null, formData: FormData) => Promise<string | null>;

type OwnerPinFormProps = {
  signIn: SignInAction;
  role: "owner" | "tenant";
  allowDemo?: boolean;
};

function SubmitPin() {
  const { pending } = useFormStatus();
  return (
    <button className={styles.button} type="submit" disabled={pending}>
      {pending ? "Sprawdzanie…" : "Zaloguj się"}
    </button>
  );
}

export default function OwnerPinForm({ signIn, role, allowDemo }: OwnerPinFormProps) {
  const [error, action] = useActionState(signIn, null);
  const [demoReady, setDemoReady] = useState(false);
  const fieldId = `${role}-pin`;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;
  const acceptsDemo = allowDemo && demoReady;
  const inputDescription = [allowDemo && hintId, error && errorId].filter(Boolean).join(" ") || undefined;

  useEffect(() => {
    // Keep the numeric-only browser validation until React can intercept demo submissions.
    if (allowDemo) setDemoReady(true);
  }, [allowDemo]);

  function handleDemoSubmit(event: FormEvent<HTMLFormElement>) {
    const code = new FormData(event.currentTarget).get("pin");
    if (typeof code === "string" && code.trim().toUpperCase() === "DEMO") {
      event.preventDefault();
      window.location.assign(ownerDemoPath);
    }
  }

  return (
    <form action={action} onSubmit={acceptsDemo ? handleDemoSubmit : undefined} aria-describedby={error ? errorId : undefined}>
      <label className={styles.pinLabel} htmlFor={fieldId}>{allowDemo ? "Kod dostępu" : "Kod PIN (6 cyfr)"}</label>
      <div className={styles.pinControls}>
        <input
          id={fieldId}
          name="pin"
          type="password"
          inputMode={acceptsDemo ? "text" : "numeric"}
          autoComplete="off"
          placeholder={allowDemo ? "Kod PIN lub DEMO" : undefined}
          pattern={acceptsDemo ? "(?:[0-9]{6}|\\s*[Dd][Ee][Mm][Oo]\\s*)" : "[0-9]{6}"}
          minLength={acceptsDemo ? undefined : 6}
          maxLength={acceptsDemo ? undefined : 6}
          aria-invalid={error ? true : undefined}
          aria-describedby={inputDescription}
          required
        />
        <SubmitPin />
      </div>
      {allowDemo && (
        <p id={hintId} className={styles.pinHint}>
          Chcesz zobaczyć, jak działa panel właściciela? Wpisz DEMO zamiast kodu PIN.
        </p>
      )}
      {error && <p id={errorId} role="alert" className={styles.error}>{error}</p>}
    </form>
  );
}
