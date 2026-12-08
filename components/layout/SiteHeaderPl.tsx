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

const mobileLanguageClass = "inline-flex min-h-11 min-w-11 items-center justify-center";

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
  const MobileMenu = homepage ? "nav" : "div";

  useEffect(() => {
    const onScroll = () => {
      const header = headerRef.current;
      if (!header) return;
      if (window.scrollY > 10)
        header.classList.add("bg-[#0C2D3A]/70", "backdrop-blur", "ring-1", "ring-white/10");
      else header.classList.remove("bg-[#0C2D3A]/70", "backdrop-blur", "ring-1", "ring-white/10");
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      id="header"
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 transition"
      onKeyDown={homepage ? (event) => {
        if (event.key === "Escape" && mobileMenuOpen) {
          event.preventDefault();
          setMobileMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      } : undefined}
    >
      <Container>
        <div className={`flex h-16 items-center justify-between${homepage ? " gap-2" : ""}`}>
          <a href="/pl" aria-label={homepage ? "SERPAKOWSKI Nieruchomości" : undefined} className={homepage ? "flex min-w-0 items-center gap-2 min-[375px]:gap-3" : "flex items-center gap-3"}>
            <img src="/logo.png" alt="SERPAKOWSKI Nieruchomości" className={homepage ? "h-10 w-10 shrink-0 rounded-full object-cover min-[375px]:h-12 min-[375px]:w-12" : "h-12 w-12 rounded-full object-cover"} />
            <span className={homepage ? "font-serif text-base leading-tight tracking-wide text-white sm:text-lg md:text-xl xl:whitespace-nowrap" : "font-serif whitespace-nowrap text-base sm:text-lg md:text-xl tracking-wide text-white"}>
              SERPAKOWSKI Nieruchomości
            </span>
          </a>

          <nav
            aria-label={homepage ? "Nawigacja główna" : undefined}
            className={homepage ? "hidden xl:flex shrink-0 items-center gap-8 whitespace-nowrap text-sm text-neutral-200/80" : "hidden md:flex items-center gap-8 text-sm text-neutral-200/80"}
          >
            {links.map(({ href, label }) => (
              <a key={href} href={href} className="hover:text-white">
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

            {homepage ? <Button href="#contact">Zgłoś mieszkanie</Button> : <Button href="/pl#contact">Zostaw zgłoszenie</Button>}
          </nav>

          <button
            ref={menuButtonRef}
            type={homepage ? "button" : undefined}
            aria-label={homepage ? (mobileMenuOpen ? "Zamknij menu" : "Otwórz menu") : undefined}
            aria-expanded={homepage ? mobileMenuOpen : undefined}
            aria-controls={homepage ? "homepage-mobile-menu" : undefined}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className={homepage ? "grid h-11 w-11 shrink-0 place-items-center rounded-md text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300 xl:hidden" : "md:hidden text-white"}
          >
            ☰
          </button>
        </div>
      </Container>
      {(homepage || mobileMenuOpen) && (
        <MobileMenu
          id={homepage ? "homepage-mobile-menu" : undefined}
          aria-label={homepage ? "Nawigacja główna" : undefined}
          hidden={homepage ? !mobileMenuOpen : undefined}
          onClick={homepage ? (event) => {
            if (event.target instanceof Element && event.target.closest("a[href]")) {
              setMobileMenuOpen(false);
            }
          } : undefined}
          className={homepage ? "max-h-[calc(100vh-4rem)] overflow-y-auto overscroll-contain border-t border-white/10 bg-[#0C2D3A]/95 backdrop-blur supports-[height:100dvh]:max-h-[calc(100dvh-4rem)] xl:hidden" : "md:hidden bg-[#0C2D3A]/95 backdrop-blur border-t border-white/10"}
        >
          <Container>
            <div className={homepage ? "flex flex-col gap-1 py-4 text-neutral-200/90 [&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-amber-300" : "py-4 flex flex-col gap-4 text-neutral-200/90"}>
              {links.map(({ href, label }) => (
                <a key={href} href={href} className={homepage ? "flex min-h-11 items-center hover:text-white" : "hover:text-white"}>{label}</a>
              ))}

              <div className={homepage ? "flex items-center gap-2" : "flex items-center gap-3 pt-2"}>
                <a href={languageLinks.pl} className={`text-xs uppercase tracking-widest text-white${homepage ? ` ${mobileLanguageClass}` : ""}`} aria-current="true" title="Aktualny język">PL</a>
                <span className="text-white/30">/</span>
                <a href={languageLinks.ru} className={`text-xs uppercase tracking-widest text-white/80 hover:text-white${homepage ? ` ${mobileLanguageClass}` : ""}`} title="Rosyjski">RU</a>
                <span className="text-white/30">/</span>
                <a href={languageLinks.en} className={`text-xs uppercase tracking-widest text-white/80 hover:text-white${homepage ? ` ${mobileLanguageClass}` : ""}`} title="English">EN</a>
              </div>

              {homepage ? (
                <>
                  <Button href="#contact" className="justify-center">Zgłoś mieszkanie</Button>
                  <a href="/pl/rent" className="flex min-h-11 items-center hover:text-white">Dla najemców</a>
                  <a href="/pl/wspolpraca" className="flex min-h-11 items-center hover:text-white">Współpraca</a>
                </>
              ) : <Button href="/pl#contact" className="justify-center">Zostaw zgłoszenie</Button>}
            </div>
          </Container>
        </MobileMenu>
      )}
    </header>
  );
}
