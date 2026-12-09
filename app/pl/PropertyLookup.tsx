"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { buttonStyle } from "../../components/layout/Button";
import { Container } from "../../components/layout/Container";
import { ownerDemoPath } from "./owner-demo/path";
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
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const helpRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Keep the form disabled until React can intercept native submission.
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isHelpOpen) return;

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !helpRef.current?.contains(event.target)) {
        setIsHelpOpen(false);
      }
    }

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsHelpOpen(false);
    }

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [isHelpOpen]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPending) return;

    const trimmedOfferNumber = offerNumber.trim();
    if (trimmedOfferNumber.toUpperCase() === "DEMO") {
      window.location.assign(ownerDemoPath);
      return;
    }

    if (!trimmedOfferNumber) {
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
      <Container className="grid gap-1 py-2.5 sm:flex sm:items-start sm:gap-4">
        <div className="relative flex items-center gap-1 sm:min-h-11 sm:shrink-0">
          <h2 id="property-lookup-heading" className="font-serif text-lg leading-tight">Masz numer oferty?</h2>
          <div ref={helpRef} className="shrink-0">
            <button
              type="button"
              aria-label="Gdzie znajdę numer oferty?"
              aria-controls="property-lookup-help"
              aria-expanded={isHelpOpen}
              aria-describedby={isHelpOpen ? "property-lookup-help" : undefined}
              onClick={() => setIsHelpOpen((open) => !open)}
              className="flex h-8 w-8 items-center justify-center rounded-full text-amber-200 hover:bg-white/10"
            >
              <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-full border border-current font-serif text-sm leading-none">i</span>
            </button>
            <p
              id="property-lookup-help"
              hidden={!isHelpOpen}
              className={`absolute left-0 top-full z-20 mt-1 w-80 max-w-full bg-[#123746] p-3.5 text-sm leading-relaxed text-neutral-100 sm:max-w-none ${styles.panel}`}
            >
              Numer oferty znajdziesz w naszych ogłoszeniach na OLX lub innych portalach. Wpisz go tutaj, aby zobaczyć szczegóły oferty, zdjęcia i dostępne materiały.
              <br />Wpisz DEMO, aby przetestować przykładową Strefę Najmu.
            </p>
          </div>
        </div>
        <form noValidate onSubmit={handleSubmit} className="w-full min-w-0 max-w-sm">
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
              placeholder="Np. 01U-1126 lub DEMO"
              value={offerNumber}
              disabled={!isReady}
              readOnly={isPending}
              aria-invalid={error === invalidOffer || undefined}
              aria-describedby={error ? "property-lookup-status" : undefined}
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
