"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import styles from "./owner-area.module.css";

type OwnerPinFormProps = {
  signIn: (previousError: string | null, formData: FormData) => Promise<string | null>;
  role?: "owner" | "tenant";
  submitLabel?: string;
};

function SubmitPin({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button className={styles.button} type="submit" disabled={pending}>
      {pending ? "Sprawdzanie…" : label}
    </button>
  );
}

export default function OwnerPinForm({ signIn, role = "owner", submitLabel = "Otwórz raport" }: OwnerPinFormProps) {
  const [error, action] = useActionState(signIn, null);
  const fieldId = `${role}-pin`;
  const errorId = `${fieldId}-error`;

  return (
    <form className={styles.pin} action={action} aria-describedby={error ? errorId : undefined}>
      <label htmlFor={fieldId}>Kod PIN (6 cyfr)</label>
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
          required
        />
        <SubmitPin label={submitLabel} />
      </div>
      {error && <p id={errorId} role="alert">{error}</p>}
    </form>
  );
}
