"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "../../components/layout/Container";

const slogans = [
  "Prowizja w 12 ratach.",
  "Do 100% rabatu przy ponownym najmie.",
  "0 zł prowizji dla najemcy.",
  "Panel zarządzania najmem.",
  "Wsparcie po przekazaniu mieszkania.",
];

const headlineClass = "font-serif text-white leading-tight tracking-tight text-4xl max-[340px]:text-[2.125rem]/[2.8125rem] sm:text-5xl md:text-6xl lg:text-7xl";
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
    <section id="homepage-hero" className="relative isolate pt-24">
      <div className="absolute inset-0 -z-10">
        <img
          src="/Depositphotos_455695662_XL.jpg"
          alt="Panorama Warszawy"
          className="h-full w-full object-cover object-[center_50%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0C2D3A]/25 to-[#0C2D3A]" />
      </div>

      <Container>
        <div className="pt-[50vh] sm:pt-[54vh] md:pt-[58vh] pb-24 sm:pb-28 md:pb-32 lg:-ml-8 xl:-ml-12">
          <div className="grid">
            <h1 className={`col-start-1 row-start-1 min-h-[2lh] ${headlineClass}`}>
              <strong
                className={`text-amber-300 inline-block transition-opacity duration-500 ${
                  isFading ? "opacity-0" : "opacity-100"
                }`}
              >
                {slogans[sloganIndex]}
              </strong>
            </h1>
            {/* Reserve space for every phrase at the current width. */}
            {slogans.map((slogan) => (
              <div key={slogan} aria-hidden="true" className={`invisible col-start-1 row-start-1 ${headlineClass}`}>
                <strong className="inline-block">{slogan}</strong>
              </div>
            ))}
          </div>

          <p className="mt-6 text-lg text-white max-w-2xl">Unikalne warunki dla właścicieli.</p>

          <div className="mt-10">
            <a href="#contact" className={`text-sm text-neutral-200/90 hover:text-white ${focusClass}`}>Zgłoś mieszkanie</a>
          </div>
        </div>
      </Container>
    </section>
  );
}
