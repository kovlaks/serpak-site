"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { buttonStyle } from "../../components/layout/Button";
import { Container } from "../../components/layout/Container";
import { lookupProperty } from "./property-lookup-action";
import styles from "./home.module.css";

const lookupCopy = {
  pl: {
    heading: "Masz numer oferty?",
    helpLabel: "Gdzie znajdę numer oferty?",
    help: "Numer oferty znajdziesz w naszych ogłoszeniach na OLX lub innych portalach. Wpisz go tutaj, aby zobaczyć szczegóły oferty, zdjęcia i dostępne materiały.",
    label: "Numer oferty",
    placeholder: "Np. 01U-1126",
    submit: "Sprawdź",
    invalidOffer: "Wpisz poprawny numer oferty, np. 01U-1126.",
    unknownOffer: "Nie znaleziono oferty o podanym numerze.",
    lookupError: "Nie udało się wyszukać oferty. Spróbuj ponownie.",
  },
  ru: {
    heading: "Есть номер объекта?",
    helpLabel: "Где найти номер объекта?",
    help: "Номер объекта указан в наших объявлениях на OLX и других порталах недвижимости. Введите его здесь, чтобы посмотреть подробную информацию об объекте, фотографии и доступные материалы.",
    label: "Номер объекта",
    placeholder: "Напр. 01U-1126",
    submit: "Найти",
    invalidOffer: "Введите корректный номер объекта, например 01U-1126.",
    unknownOffer: "Объект с указанным номером не найден.",
    lookupError: "Не удалось найти объект. Попробуйте ещё раз.",
  },
  en: {
    heading: "Have a Property Reference Number?",
    helpLabel: "Where can I find the property reference number?",
    help: "You can find the property reference number in our listings on OLX or other property portals. Enter it here to view property details, photographs and available materials.",
    label: "Property reference number",
    placeholder: "E.g. 01U-1126",
    submit: "Find",
    invalidOffer: "Enter a valid property reference number, e.g. 01U-1126.",
    unknownOffer: "No property was found with this reference number.",
    lookupError: "We could not find the property. Please try again.",
  },
};

export default function PropertyLookup({ locale = "pl" }: { locale?: "pl" | "ru" | "en" }) {
  const copy = lookupCopy[locale];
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

    if (!offerNumber.trim()) {
      setError(copy.invalidOffer);
      inputRef.current?.focus();
      return;
    }

    setError("");
    setIsPending(true);

    try {
      const result = await lookupProperty(offerNumber);
      if (result === "invalid") {
        setError(copy.invalidOffer);
        inputRef.current?.focus();
      } else if (result === "missing") {
        setError(copy.unknownOffer);
      }
    } catch {
      setError(copy.lookupError);
    } finally {
      setIsPending(false);
    }
  }

  return (
    <section
      id="numer-oferty"
      aria-labelledby="property-lookup-heading"
      className={`scroll-mt-20 ${styles.lightSection}`}
    >
      <Container className="grid gap-1 py-2.5 sm:flex sm:items-start sm:gap-4">
        <div className="relative flex items-center gap-1 sm:min-h-11 sm:shrink-0">
          <h2 id="property-lookup-heading" className="font-serif text-lg leading-tight">{copy.heading}</h2>
          <div ref={helpRef} className="shrink-0">
            <button
              type="button"
              aria-label={copy.helpLabel}
              aria-controls="property-lookup-help"
              aria-expanded={isHelpOpen}
              aria-describedby={isHelpOpen ? "property-lookup-help" : undefined}
              onClick={() => setIsHelpOpen((open) => !open)}
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-sky-200 active:bg-sky-200"
            >
              <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-full border border-current font-serif text-sm leading-none">i</span>
            </button>
            <p
              id="property-lookup-help"
              hidden={!isHelpOpen}
              className={`absolute left-0 top-full z-20 mt-1 w-80 max-w-full bg-[#123746] p-3.5 text-sm leading-relaxed text-neutral-100 sm:max-w-none ${styles.panel}`}
            >
              {copy.help}
            </p>
          </div>
        </div>
        <form noValidate onSubmit={handleSubmit} className="w-full min-w-0 max-w-sm">
          <label htmlFor="property-lookup-offer" className="sr-only">{copy.label}</label>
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
              placeholder={copy.placeholder}
              value={offerNumber}
              disabled={!isReady}
              readOnly={isPending}
              aria-invalid={error === copy.invalidOffer || undefined}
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
              className={`min-h-11 shrink-0 aria-disabled:cursor-wait ${buttonStyle(!isReady || isPending)} ${styles.lookupButton}`}
            >
              {copy.submit}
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
