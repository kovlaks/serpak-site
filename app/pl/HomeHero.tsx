"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "../../components/layout/Container";
import HomeSplitCalculator from "./HomeSplitCalculator";
import styles from "./home.module.css";

const slogans = [
  "Prowizja w 12 ratach.",
  "Do 100% rabatu przy ponownym najmie.",
  "0 zł prowizji dla najemcy.",
  "Panel zarządzania najmem.",
  "Wsparcie po przekazaniu mieszkania.",
];

const headlineClass = "col-start-1 row-start-1 font-serif text-[2rem] leading-tight tracking-tight max-[340px]:text-[1.875rem] sm:text-4xl lg:text-5xl xl:text-[3.5rem]";
const sloganClass = "inline-block max-sm:font-medium max-sm:text-balance";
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
    <section id="homepage-hero" className="relative isolate pb-6 pt-28 sm:pb-8 lg:pt-32">
      <div className="absolute inset-0 -z-10">
        <img
          src="/Depositphotos_455695662_XL.jpg"
          alt="Panorama Warszawy"
          className="h-full w-full object-cover object-center lg:object-[center_32%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0C2D3A]/25 to-[#0C2D3A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C2D3A]/90 via-[#0C2D3A]/50 to-transparent" />
      </div>

      <Container>
        <div className="max-w-xl lg:w-[54%] xl:max-w-[38rem]">
          <p className="text-sm font-semibold tracking-[0.14em] text-amber-300">
            UNIKALNE WARUNKI DLA WŁAŚCICIELI
          </p>
          <div className="mt-3 grid">
            <h1 className={headlineClass}>
              <strong
                className={`${sloganClass} text-amber-300 transition-opacity duration-500 ${
                  isFading ? "opacity-0" : "opacity-100"
                }`}
              >
                {slogans[sloganIndex]}
              </strong>
            </h1>
            {/* Reserve space for every slogan using the visible headline typography. */}
            {slogans.map((slogan) => (
              <div
                key={slogan}
                aria-hidden="true"
                className={`invisible ${headlineClass}`}
              >
                <strong className={sloganClass}>{slogan}</strong>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#contact" className={`${styles.primaryButton} gap-2 motion-reduce:transition-none ${focusClass}`}>
              Zgłoś mieszkanie <span aria-hidden="true">→</span>
            </a>
            <a href="/pl/najem-split" className={`${styles.textLink} ${focusClass}`}>
              Poznaj Najem Split <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="mt-8 lg:mt-14">
          <HomeSplitCalculator />
        </div>
      </Container>
    </section>
  );
}
