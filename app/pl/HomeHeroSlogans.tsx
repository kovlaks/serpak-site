"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import styles from "./home-hero-slogans.module.css";

const slides = [
  {
    headline: "Prowizja w 12 ratach",
    accent: "bez odsetek.",
    description: "Rozłóż prowizję na 12 miesięcznych płatności bez dodatkowych kosztów finansowania.",
  },
  {
    headline: "Ponowny najem.",
    accent: "Do 100% rabatu.",
    description: "Jeśli najemca wyprowadzi się przed terminem, niewykorzystaną część prowizji zaliczymy na poczet kolejnego wynajmu.",
  },
  {
    headline: "Większa atrakcyjność oferty.",
    accent: "0 zł prowizji dla najemcy.",
    description: "Brak prowizji dla najemcy ułatwia i przyspiesza wynajem mieszkania.",
  },
  {
    headline: "Twoje mieszkanie.",
    accent: "Pod Twoją kontrolą.",
    description: "Aktualizacje, raty, płatności i dokumenty w jednym panelu Strefa Najmu.",
  },
  {
    headline: "Przekazanie kluczy",
    accent: "to nie koniec współpracy.",
    description: "14 dni dodatkowego wsparcia po przekazaniu mieszkania najemcy.",
  },
  {
    headline: "Twoje mieszkanie.",
    accent: "Indywidualna umowa.",
    description: "Umowa najmu dopasowana do Twojej nieruchomości i warunków najmu.",
  },
];

const rotationDelay = 5_000;

export default function HomeHeroSlogans() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const dotButtons = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (paused || hovering || focused || touching || reducedMotion) return;

    const timer = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, rotationDelay);
    return () => window.clearTimeout(timer);
  }, [activeSlide, paused, hovering, focused, touching, reducedMotion]);

  function navigateDots(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowLeft":
        next = (index + slides.length - 1) % slides.length;
        break;
      case "ArrowRight":
        next = (index + 1) % slides.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = slides.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActiveSlide(next);
    dotButtons.current[next]?.focus();
  }

  return (
    <div
      className={styles.carousel}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovering(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setHovering(false);
      }}
      onPointerDown={(event) => {
        if (event.pointerType === "touch") setTouching(true);
      }}
      onPointerUp={() => setTouching(false)}
      onPointerCancel={() => setTouching(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <p id="split-title" className={styles.eyebrow}>UNIKALNE WARUNKI DLA WŁAŚCICIELI</p>

      <div id="home-hero-slogans" aria-live={focused || paused ? "polite" : "off"}>
        <h1 className={styles.headline}>
          {slides.map(({ headline, accent }, index) => (
            <span key={accent} className={styles.slide} aria-hidden={index !== activeSlide}>
              <span className={styles.line}>{headline}</span>{" "}
              <span className={`${styles.line} ${styles.accent}`}>{accent}</span>
            </span>
          ))}
        </h1>
        <div className={styles.descriptions}>
          {slides.map(({ description }, index) => (
            <p key={description} className={styles.slide} aria-hidden={index !== activeSlide}>
              {description}
            </p>
          ))}
        </div>
      </div>

      <div className={styles.controls} role="group" aria-label="Nawigacja po slajdach">
        {slides.map(({ headline, accent }, index) => (
          <button
            key={accent}
            ref={(button) => { dotButtons.current[index] = button; }}
            type="button"
            className={styles.dot}
            aria-label={`Slajd ${index + 1} z ${slides.length}: ${headline} ${accent}`}
            aria-controls="home-hero-slogans"
            aria-current={index === activeSlide ? "true" : undefined}
            onClick={() => setActiveSlide(index)}
            onKeyDown={(event) => navigateDots(event, index)}
          >
            <span aria-hidden="true" />
          </button>
        ))}
        <button
          type="button"
          className={styles.rotationToggle}
          aria-label={paused ? "Wznów automatyczną zmianę slajdów" : "Wstrzymaj automatyczną zmianę slajdów"}
          aria-controls="home-hero-slogans"
          onClick={() => setPaused((current) => !current)}
        >
          <span aria-hidden="true" className={paused ? styles.play : styles.pause} />
        </button>
      </div>
    </div>
  );
}
