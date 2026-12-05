"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Container } from "../../components/layout/Container";
import { lookupProperty } from "./property-lookup-action";

const invalidOffer = "Wpisz poprawny numer oferty, np. 01U-1126.";
const unknownOffer = "Nie znaleziono oferty o podanym numerze.";
const lookupError = "Nie udało się wyszukać oferty. Spróbuj ponownie.";
const focusClass = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300";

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
    <section className="py-4 sm:py-5" aria-labelledby="property-lookup-heading">
      <Container>
        <div className="grid gap-4 rounded-2xl bg-[#123746] p-4 ring-1 ring-white/10 sm:p-6 md:grid-cols-[1fr_auto] md:items-center md:gap-6">
          <div>
            <h2 id="property-lookup-heading" className="font-serif text-2xl leading-tight text-white sm:text-3xl">
              Masz numer oferty?
            </h2>
          </div>

          <form noValidate onSubmit={handleSubmit}>
            <label htmlFor="property-lookup-offer" className="block text-sm font-semibold text-white">
              Numer oferty
            </label>
            <div className="mt-1.5 flex flex-col gap-2 min-[400px]:flex-row">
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
                className={`min-w-0 flex-1 rounded-2xl border border-white/15 bg-[#0C2D3A] px-4 py-2.5 text-base text-white placeholder:text-neutral-300 md:w-44 ${focusClass}`}
              />
              <button
                type="submit"
                disabled={!isReady}
                aria-disabled={isPending || undefined}
                aria-busy={isPending}
                className={`shrink-0 rounded-2xl bg-amber-400 px-5 py-3 text-sm font-semibold tracking-wide text-[#0C2D3A] transition hover:bg-amber-300 aria-disabled:cursor-wait aria-disabled:opacity-70 ${focusClass}`}
              >
                Zobacz ofertę
              </button>
            </div>
            <p id="property-lookup-help" className="mt-2 text-sm leading-snug text-neutral-200/90">
              Numer oferty znajdziesz w naszych ogłoszeniach nieruchomości.
            </p>
            <p id="property-lookup-status" role="status" className="text-sm text-amber-200">
              {error && <span className="mt-2 block">{error}</span>}
            </p>
          </form>
        </div>
      </Container>
    </section>
  );
}
