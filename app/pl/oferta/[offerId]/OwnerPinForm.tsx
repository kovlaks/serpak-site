"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import styles from "./owner-area.module.css";

type OwnerPinFormProps = {
  signIn: (previousError: string | null, formData: FormData) => Promise<string | null>;
};

function SubmitPin() {
  const { pending } = useFormStatus();
  return (
    <button className={styles.button} type="submit" disabled={pending}>
      {pending ? "Sprawdzanie…" : "Otwórz raport"}
    </button>
  );
}

export default function OwnerPinForm({ signIn }: OwnerPinFormProps) {
  const [error, action] = useActionState(signIn, null);

  return (
    <form className={styles.pin} action={action} aria-describedby={error ? "owner-pin-error" : undefined}>
      <label htmlFor="owner-pin">Kod PIN (6 cyfr)</label>
      <div className={styles.pinControls}>
        <input
          id="owner-pin"
          name="pin"
          type="password"
          inputMode="numeric"
          autoComplete="off"
          pattern="[0-9]{6}"
          minLength={6}
          maxLength={6}
          required
        />
        <SubmitPin />
      </div>
      {error && <p id="owner-pin-error" role="alert">{error}</p>}
    </form>
  );
}
