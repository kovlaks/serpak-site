"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import styles from "./property-access.module.css";

export type SignInAction = (previousError: string | null, formData: FormData) => Promise<string | null>;

type OwnerPinFormProps = {
  signIn: SignInAction;
  role: "owner" | "tenant";
};

function SubmitPin() {
  const { pending } = useFormStatus();
  return (
    <button className={styles.button} type="submit" disabled={pending}>
      {pending ? "Sprawdzanie…" : "Zaloguj się"}
    </button>
  );
}

export default function OwnerPinForm({ signIn, role }: OwnerPinFormProps) {
  const [error, action] = useActionState(signIn, null);
  const fieldId = `${role}-pin`;
  const errorId = `${fieldId}-error`;

  return (
    <form action={action} aria-describedby={error ? errorId : undefined}>
      <label className={styles.pinLabel} htmlFor={fieldId}>Kod PIN (6 cyfr)</label>
      <div className={styles.pinControls}>
        <input
          id={fieldId}
          name="pin"
          type="password"
          inputMode="numeric"
          autoComplete="off"
          pattern="[0-9]{6}"
          minLength={6}
          maxLength={6}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          required
        />
        <SubmitPin />
      </div>
      {error && <p id={errorId} role="alert" className={styles.error}>{error}</p>}
    </form>
  );
}
