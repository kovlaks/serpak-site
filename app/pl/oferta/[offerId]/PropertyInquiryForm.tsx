"use client";

import { FormEvent, useId, useRef, useState } from "react";
import { normalizePropertyIdentifier } from "../../../../lib/property-identifier";
import styles from "./property-inquiry-form.module.css";

const FORM_ENDPOINT = "https://formspree.io/f/xwvyennd";

type SubmissionStatus = { kind: "success" | "error" | "validation"; message: string };

export default function PropertyInquiryForm({ offerNumber, compact }: { offerNumber: string; compact?: boolean }) {
  const nameId = useId();
  const phoneId = useId();
  const offerId = useId();
  const questionId = useId();
  const statusId = useId();
  const pendingRef = useRef(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [editableOfferNumber, setEditableOfferNumber] = useState(offerNumber);
  const [question, setQuestion] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<SubmissionStatus | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pendingRef.current) return;

    const trimmedPhone = phone.trim();
    if (!trimmedPhone) {
      setStatus({ kind: "validation", message: "Podaj numer telefonu, aby wysłać zapytanie." });
      return;
    }

    pendingRef.current = true;
    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: trimmedPhone,
          offer_number: normalizePropertyIdentifier(editableOfferNumber) ?? editableOfferNumber.trim(),
          original_offer_number: offerNumber,
          message: question.trim(),
          page_language: "pl",
          source_page: `/pl/oferta/${offerNumber}`,
          source: "SERPAKOWSKI property page",
          submitted_at: new Date().toISOString(),
        }),
      });

      if (!response.ok) throw new Error("Formspree submission failed");

      setName("");
      setPhone("");
      setEditableOfferNumber(offerNumber);
      setQuestion("");
      setStatus({
        kind: "success",
        message: "Dziękujemy. Otrzymaliśmy zapytanie i skontaktujemy się z Tobą.",
      });
    } catch {
      setStatus({
        kind: "error",
        message: "Nie udało się wysłać zapytania. Spróbuj ponownie lub skontaktuj się z nami telefonicznie.",
      });
    } finally {
      pendingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <form className={compact ? `${styles.form} ${styles.compact}` : styles.form} onSubmit={handleSubmit} noValidate aria-label="Zapytanie o nieruchomość">
      <div className={styles.field}>
        <label htmlFor={nameId}>Imię <span className={styles.optional}>(opcjonalnie)</span></label>
        <input
          id={nameId}
          name="name"
          type="text"
          autoComplete="name"
          maxLength={120}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Twoje imię"
          className={styles.control}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor={phoneId}>Telefon <span className={styles.required} aria-label="wymagane">*</span></label>
        <input
          id={phoneId}
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          required
          maxLength={40}
          value={phone}
          onChange={(event) => {
            setPhone(event.target.value);
            if (status?.kind === "validation") setStatus(null);
          }}
          placeholder="+48 000 000 000"
          aria-invalid={status?.kind === "validation"}
          aria-describedby={status?.kind === "validation" ? statusId : undefined}
          className={styles.control}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor={offerId}>Numer oferty <span className={styles.optional}>(opcjonalnie)</span></label>
        <input
          id={offerId}
          name="offer_number"
          type="text"
          maxLength={64}
          value={editableOfferNumber}
          onChange={(event) => setEditableOfferNumber(event.target.value)}
          className={styles.control}
        />
      </div>
      <div className={styles.field}>
        <label htmlFor={questionId}>Twoje pytanie <span className={styles.optional}>(opcjonalnie)</span></label>
        <textarea
          id={questionId}
          name="message"
          rows={4}
          maxLength={2000}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="O co chcesz zapytać?"
          className={styles.control}
        />
      </div>
      <div className={styles.actions}>
        <button type="submit" className={styles.submit} disabled={isSubmitting}>
          {isSubmitting ? "Wysyłanie..." : "Wyślij zapytanie"}
        </button>
        {status ? (
          <p
            id={statusId}
            role={status.kind === "success" ? "status" : "alert"}
            className={status.kind === "success" ? styles.success : styles.error}
          >
            {status.message}
          </p>
        ) : null}
      </div>
      <p className={styles.privacy}>
        Wysyłając formularz, potwierdzasz zapoznanie się z{" "}
        <a href="/pl/polityka-prywatnosci">polityką prywatności</a>.
      </p>
    </form>
  );
}
