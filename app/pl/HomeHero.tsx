"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "../../components/layout/Container";
import styles from "./home.module.css";

const copy = {
  pl: {
    headingContext: "Wynajem mieszkań w Warszawie",
    headline: "Unikalne warunki dla właścicieli",
    slogans: [
      "Prowizja w 12 ratach",
      "Zmiana najemcy z rabatem",
      "Twój najem pod kontrolą",
      "Wsparcie po wynajmie",
    ],
    cta: "Zgłoś mieszkanie",
    imageAlt: "Panorama Warszawy",
  },
  ru: {
    headingContext: "Сдача квартир в Варшаве",
    headline: "Уникальные условия для собственников",
    slogans: [
      "Комиссия в 12 платежей",
      "Замена арендатора со скидкой",
      "Ваша аренда под контролем",
      "Поддержка после сдачи квартиры",
    ],
    cta: "Сдать квартиру",
    imageAlt: "Панорама Варшавы",
  },
  en: {
    headingContext: "Apartment Letting in Warsaw",
    headline: "Exclusive Terms for Property Owners",
    slogans: [
      "Commission in 12 Instalments",
      "Discounts on Tenant Replacement",
      "Your Rental Under Control",
      "Support After Letting",
    ],
    cta: "List Your Property",
    imageAlt: "Warsaw skyline",
  },
};

const headlineClass = "font-serif text-4xl leading-tight tracking-tight [overflow-wrap:anywhere] max-[340px]:text-[2.125rem]/[2.8125rem] sm:text-5xl md:text-6xl lg:text-7xl";
const sloganSlotClass = "col-start-1 row-start-1 self-center";
const focusClass = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300";

export default function HomeHero({ locale = "pl" }: { locale?: keyof typeof copy }) {
  const { headingContext, headline, slogans, cta, imageAlt } = copy[locale];
  const sloganCount = slogans.length;
  const [sloganIndex, setSloganIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const fadeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setIsFading(true);
      fadeTimeoutRef.current = window.setTimeout(() => {
        setSloganIndex((previous) => (previous + 1) % sloganCount);
        setIsFading(false);
      }, 350);
    }, 2500);

    return () => {
      window.clearInterval(intervalId);
      if (fadeTimeoutRef.current !== null) {
        window.clearTimeout(fadeTimeoutRef.current);
      }
    };
  }, [sloganCount]);

  return (
    <section id="homepage-hero" className={`relative isolate ${locale === "pl" ? "pb-6" : styles.localizedHero} sm:pb-8`}>
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className={`${styles.heroBackdrop} absolute inset-0`}>
          <picture className="contents">
            <source
              type="image/webp"
              srcSet="/warsaw-hero-1856.webp 1856w, /warsaw-hero-2320.webp 2320w, /warsaw-hero-3712.webp 3712w, /warsaw-hero-4176.webp 4176w, /warsaw-hero-5568.webp 5568w"
              sizes="(max-width: 639px) max(2000px, calc(180vh + 500px)), (max-width: 1023px) max(1800px, 100vw), max(1600px, 100vw)"
            />
            <img
              src="/Depositphotos_455695662_XL.jpg"
              alt={imageAlt}
              className={`${styles.heroImage} ${styles.polishHeroImage}`}
              fetchPriority="high"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0C2D3A]/25 to-[#0C2D3A]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C2D3A]/90 via-[#0C2D3A]/50 to-transparent" />
        </div>
      </div>

      <Container className={styles.heroFirstScreen}>
        <div className="lg:-ml-4 xl:[margin-left:max(-3rem,calc(39rem_-_50vw))]">
          <h1 className={`${headlineClass} text-white`}>
            <span className="mb-2 block font-sans text-sm font-medium leading-snug tracking-wide text-white/90 sm:text-base lg:text-lg">
              {headingContext}
            </span>{" "}
            <span className="block">{headline}</span>
          </h1>
          <div className={`${headlineClass} grid`}>
            <strong
              className={`${sloganSlotClass} text-amber-300 transition-opacity duration-500 ${
                isFading ? "opacity-0" : "opacity-100"
              }`}
            >
              {slogans[sloganIndex]}
            </strong>
            {/* Reserve space for every slogan using the visible headline typography. */}
            {slogans.map((slogan) => (
              <strong
                key={slogan}
                aria-hidden="true"
                className={`invisible ${sloganSlotClass}`}
              >
                {slogan}
              </strong>
            ))}
          </div>

          <a href="#contact" className={`${styles.heroLink} ${styles.textLink} ${focusClass}`}>
            {cta} <span aria-hidden="true">→</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
