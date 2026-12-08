"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { buttonStyle } from "../../components/layout/Button";
import { Container } from "../../components/layout/Container";
import { lookupProperty } from "./property-lookup-action";
import styles from "./home.module.css";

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
      className={`scroll-mt-20 ${styles.lookup}`}
    >
      <Container className="grid grid-cols-1 items-start gap-2 py-2.5 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] md:items-center md:gap-6">
        <div>
          <h2 id="property-lookup-heading" className="font-serif text-lg leading-tight">Masz numer oferty?</h2>
          <p id="property-lookup-help" className="mt-1 text-sm leading-relaxed text-neutral-200/90">
            Masz numer oferty z OLX lub innego portalu? Wpisz go, aby zobaczyć szczegóły, zdjęcia i dostępne materiały.
          </p>
        </div>
        <form noValidate onSubmit={handleSubmit}>
          <label htmlFor="property-lookup-offer" className="sr-only">Numer oferty</label>
          <div className="flex gap-2">
            <input
              ref={inputRef}
              id="property-lookup-offer"
              name="offerNumber"
              type="text"
              required
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              placeholder="Np. 01U/1126"
              value={offerNumber}
              disabled={!isReady}
              readOnly={isPending}
              aria-invalid={error === invalidOffer || undefined}
              aria-describedby={error ? "property-lookup-help property-lookup-status" : "property-lookup-help"}
              onChange={(event) => {
                setOfferNumber(event.target.value);
                setError("");
              }}
              className={`min-h-11 min-w-0 flex-1 px-4 py-2 text-base sm:text-sm ${styles.lookupInput}`}
            />
            <button
              type="submit"
              disabled={!isReady}
              aria-disabled={isPending || undefined}
              aria-busy={isPending}
              className={`min-h-11 shrink-0 aria-disabled:cursor-wait ${buttonStyle(!isReady || isPending)}`}
            >
              Sprawdź
            </button>
          </div>
          <p id="property-lookup-status" role="status" className={`text-sm ${styles.lookupStatus}`}>
            {error && <span className="mt-2 block">{error}</span>}
          </p>
        </form>
      </Container>
    </section>
  );
}
