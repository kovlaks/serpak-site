"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { lookupProperty } from "./property-lookup-action";
import styles from "./home-footer.module.css";

const invalidOffer = "Wpisz poprawny numer oferty, np. 01U-1126.";
const unknownOffer = "Nie znaleziono oferty o podanym numerze.";
const lookupError = "Nie udało się wyszukać oferty. Spróbuj ponownie.";

export default function PropertyLookup() {
  const [offerNumber, setOfferNumber] = useState("");
  const [error, setError] = useState("");
  const [isReady, setIsReady] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Keep the form disabled until React can intercept native submission.
    setIsReady(true);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPending) return;

    if (!offerNumber.trim()) {
      setError(invalidOffer);
      inputRef.current?.focus();
      return;
    }

    setError("");
    setIsPending(true);

    try {
      const result = await lookupProperty(offerNumber);
      if (result === "invalid") {
        setError(invalidOffer);
        inputRef.current?.focus();
      } else if (result === "missing") {
        setError(unknownOffer);
      }
    } catch {
      setError(lookupError);
    } finally {
      setIsPending(false);
    }
  }

  return (
    <section
      id="numer-oferty"
      aria-labelledby="property-lookup-heading"
      className={`mt-6 max-w-md scroll-mt-20 p-4 ${styles.lookup}`}
    >
      <h2 id="property-lookup-heading" className="font-serif text-xl leading-tight">Masz numer oferty?</h2>
      <form noValidate onSubmit={handleSubmit}>
        <label htmlFor="property-lookup-offer" className="sr-only">Numer oferty</label>
        <div className="mt-2 flex gap-2">
          <input
            ref={inputRef}
            id="property-lookup-offer"
            name="offerNumber"
            type="text"
            required
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            placeholder="np. 01U-1126"
            value={offerNumber}
            disabled={!isReady}
            readOnly={isPending}
            aria-invalid={error === invalidOffer || undefined}
            aria-describedby={error ? "property-lookup-help property-lookup-status" : "property-lookup-help"}
            onChange={(event) => {
              setOfferNumber(event.target.value);
              setError("");
            }}
            className={`min-h-11 min-w-0 flex-1 px-2.5 py-2 text-base ${styles.lookupInput}`}
          />
          <button
            type="submit"
            disabled={!isReady}
            aria-disabled={isPending || undefined}
            aria-busy={isPending}
            className={`min-h-11 shrink-0 px-3 text-sm font-semibold aria-disabled:cursor-wait ${styles.lookupButton}`}
          >
            Zobacz ofertę
          </button>
        </div>
        <p id="property-lookup-help" className={`mt-2 text-[13px] leading-relaxed ${styles.lookupHelp}`}>
          Numer oferty znajdziesz w naszych ogłoszeniach nieruchomości.
        </p>
        <p id="property-lookup-status" role="status" className={`text-sm ${styles.lookupStatus}`}>
          {error && <span className="mt-2 block">{error}</span>}
        </p>
      </form>
    </section>
  );
}
