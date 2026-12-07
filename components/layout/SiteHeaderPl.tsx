"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "./Button";
import { Container } from "./Container";

const languageSwitcherMap = {
  home: { ru: "/ru", pl: "/pl", en: "/en" },
  rent: { ru: "/ru/rent", pl: "/pl/rent", en: "/en/rent" },
  landlord: { ru: "/ru/landlord", pl: "/pl/landlord", en: "/en/landlord" },
  partnership: { ru: "/ru/wspolpraca", pl: "/pl/wspolpraca", en: "/en/partnership" },
} as const;

const defaultNavigation = [
  { href: "/pl#services", label: "Usługi" },
  { href: "/pl/wspolpraca", label: "Współpraca" },
  { href: "/pl#contact", label: "Kontakt" },
];

const homepageNavigation = [
  { href: "#najem-split", label: "Najem Split" },
  { href: "#strefa-najmu", label: "Strefa Najmu" },
  { href: "#jak-to-dziala", label: "Jak to działa" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Kontakt" },
];

const focusClass = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--home-gold-hover)]";
const homepageCtaClass = `inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-lg bg-[var(--home-gold)] px-4 py-2.5 text-center text-sm font-semibold text-[var(--home-deep)] transition-colors hover:bg-[var(--home-gold-hover)] active:bg-[var(--home-gold-active)] motion-reduce:transition-none ${focusClass}`;

function getLanguageLinks(pathname: string) {
  if (pathname === "/ru/rent" || pathname === "/rent" || pathname === "/pl/rent" || pathname === "/en/rent") return languageSwitcherMap.rent;
  if (pathname === "/ru/landlord" || pathname === "/landlord" || pathname === "/pl/landlord" || pathname === "/en/landlord") return languageSwitcherMap.landlord;
  if (pathname === "/ru/wspolpraca" || pathname === "/wspolpraca" || pathname === "/pl/wspolpraca" || pathname === "/en/partnership") return languageSwitcherMap.partnership;
  return languageSwitcherMap.home;
}


export function SiteHeaderPl({ homepage = false }: { homepage?: boolean }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const languageLinks = getLanguageLinks(pathname);
  const headerRef = useRef<HTMLElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const links = homepage ? homepageNavigation : defaultNavigation;

  useEffect(() => {
    if (homepage) return;
    const onScroll = () => {
      const header = headerRef.current;
      if (!header) return;
      if (window.scrollY > 10)
        header.classList.add("bg-[#0C2D3A]/70", "backdrop-blur", "ring-1", "ring-white/10");
      else header.classList.remove("bg-[#0C2D3A]/70", "backdrop-blur", "ring-1", "ring-white/10");
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [homepage]);

  return (
    <header
      id="header"
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition${homepage ? " border-b border-[var(--home-dark-border)] bg-[var(--home-deep)] text-[var(--home-ivory)] [--home-focus:var(--home-gold-hover)]" : ""}`}
      onKeyDown={homepage ? (event) => {
        if (event.key === "Escape" && mobileMenuOpen) {
          setMobileMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      } : undefined}
    >
      <Container>
        <div className={`flex h-16 items-center justify-between${homepage ? " gap-2 lg:gap-4" : ""}`}>
          <a href="/pl" className={homepage ? `flex min-w-0 items-center gap-2 sm:gap-3 ${focusClass}` : "flex items-center gap-3"}>
            <img src="/logo.png" alt="SERPAKOWSKI Nieruchomości" className={homepage ? "h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-[var(--home-dark-border)] sm:h-12 sm:w-12" : "h-12 w-12 rounded-full object-cover"} />
            <span className={homepage ? "font-serif text-sm leading-tight text-[var(--home-ivory)] sm:whitespace-nowrap sm:text-lg xl:text-xl" : "font-serif whitespace-nowrap text-base sm:text-lg md:text-xl tracking-wide text-white"}>
              SERPAKOWSKI Nieruchomości
            </span>
          </a>

          <nav
            aria-label={homepage ? "Nawigacja główna" : undefined}
            className={homepage ? "hidden shrink-0 items-center gap-4 text-sm text-[var(--home-light-muted)] lg:flex xl:gap-6" : "hidden md:flex items-center gap-8 text-sm text-neutral-200/80"}
          >
            {links.map(({ href, label }) => (
              <a key={href} href={href} className={homepage ? `whitespace-nowrap hover:text-[var(--home-ivory)] ${focusClass}` : "hover:text-white"}>
                {label}
              </a>
            ))}

            <div className="flex items-center gap-3">
              <a href={languageLinks.pl} className="text-xs uppercase tracking-widest text-white" aria-current="true" title="Aktualny język">PL</a>
              <span className="text-white/30">/</span>
              <a href={languageLinks.ru} className="text-xs uppercase tracking-widest text-white/80 hover:text-white" title="Rosyjski">RU</a>
              <span className="text-white/30">/</span>
              <a href={languageLinks.en} className="text-xs uppercase tracking-widest text-white/80 hover:text-white" title="English">EN</a>
            </div>

            {homepage ? <a href="#contact" className={homepageCtaClass}>Zgłoś mieszkanie</a> : <Button href="/pl#contact">Zostaw zgłoszenie</Button>}
          </nav>

          <button
            ref={menuButtonRef}
            type={homepage ? "button" : undefined}
            aria-label={homepage ? (mobileMenuOpen ? "Zamknij menu" : "Otwórz menu") : undefined}
            aria-expanded={homepage ? mobileMenuOpen : undefined}
            aria-controls={homepage && mobileMenuOpen ? "homepage-mobile-menu" : undefined}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={homepage ? `inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-xl text-[var(--home-ivory)] hover:bg-[var(--home-green)] lg:hidden ${focusClass}` : "md:hidden text-white"}
          >
            ☰
          </button>
        </div>
      </Container>
      {mobileMenuOpen && (
        <div
          id={homepage ? "homepage-mobile-menu" : undefined}
          role={homepage ? "navigation" : undefined}
          aria-label={homepage ? "Nawigacja główna" : undefined}
          className={homepage ? "max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[var(--home-dark-border)] bg-[var(--home-deep)] lg:hidden" : "md:hidden bg-[#0C2D3A]/95 backdrop-blur border-t border-white/10"}
        >
          <Container>
            <div className={homepage ? "flex flex-col gap-3 py-4 text-[var(--home-light-muted)]" : "py-4 flex flex-col gap-4 text-neutral-200/90"}>
              {links.map(({ href, label }) => (
                <a key={href} href={href} onClick={homepage ? () => setMobileMenuOpen(false) : undefined} className={homepage ? `flex min-h-11 items-center hover:text-[var(--home-ivory)] ${focusClass}` : "hover:text-white"}>{label}</a>
              ))}

              <div className="flex items-center gap-3 pt-2">
                <a href={languageLinks.pl} className="text-xs uppercase tracking-widest text-white" aria-current="true" title="Aktualny język">PL</a>
                <span className="text-white/30">/</span>
                <a href={languageLinks.ru} className="text-xs uppercase tracking-widest text-white/80 hover:text-white" title="Rosyjski">RU</a>
                <span className="text-white/30">/</span>
                <a href={languageLinks.en} className="text-xs uppercase tracking-widest text-white/80 hover:text-white" title="English">EN</a>
              </div>

              {homepage ? (
                <>
                  <a href="#contact" onClick={() => setMobileMenuOpen(false)} className={homepageCtaClass}>Zgłoś mieszkanie</a>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[var(--home-dark-border)] pt-3 text-sm text-[var(--home-light-muted)]">
                    <a href="/pl/rent" className="hover:text-white">Dla najemców</a>
                    <a href="/pl/wspolpraca" className="hover:text-white">Współpraca</a>
                  </div>
                </>
              ) : <Button href="/pl#contact" className="justify-center">Zostaw zgłoszenie</Button>}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
