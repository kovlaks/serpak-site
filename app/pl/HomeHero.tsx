"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "../../components/layout/Container";
import HomeSplitCalculator from "./HomeSplitCalculator";
import styles from "./home.module.css";

const slogans = [
  "Prowizja w 12 ratach",
  "Zmiana najemcy z rabatem",
  "Twój najem pod kontrolą",
  "Wsparcie po wynajmie",
];

const headlineClass = "font-serif text-4xl leading-tight tracking-tight [overflow-wrap:anywhere] max-[340px]:text-[2.125rem]/[2.8125rem] sm:text-5xl md:text-6xl lg:text-7xl";
const sloganSlotClass = "col-start-1 row-start-1 self-center";
const focusClass = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300";

export default function HomeHero() {
  const [sloganIndex, setSloganIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const fadeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setIsFading(true);
      fadeTimeoutRef.current = window.setTimeout(() => {
        setSloganIndex((previous) => (previous + 1) % slogans.length);
        setIsFading(false);
      }, 350);
    }, 2500);

    return () => {
      window.clearInterval(intervalId);
      if (fadeTimeoutRef.current !== null) {
        window.clearTimeout(fadeTimeoutRef.current);
      }
    };
  }, []);

  return (
    <section id="homepage-hero" className="relative isolate pb-6 sm:pb-8">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className={`${styles.heroBackdrop} absolute inset-0`}>
          <img
            src="/Depositphotos_455695662_XL.jpg"
            alt="Panorama Warszawy"
            className={styles.heroImage}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0C2D3A]/25 to-[#0C2D3A]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C2D3A]/90 via-[#0C2D3A]/50 to-transparent" />
        </div>
      </div>

      <Container className={styles.heroFirstScreen}>
        <div className="lg:-ml-4 xl:[margin-left:max(-3rem,calc(39rem_-_50vw))]">
          <h1 className={`${headlineClass} text-white`}>
            Unikalne warunki dla właścicieli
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

          <a href="/pl/najem-split" className={`${styles.heroLink} ${styles.textLink} ${focusClass}`}>
            Poznaj Najem Split <span aria-hidden="true">→</span>
          </a>
        </div>
      </Container>

      <Container className="pt-0.5">
        <HomeSplitCalculator />
      </Container>
    </section>
  );
}
