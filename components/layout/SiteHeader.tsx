"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "./Button";
import { Container } from "./Container";
import { PublicLanguageSelector } from "./PublicLanguageSelector";

const languageSwitcherMap = {
  home: { ru: "/ru", pl: "/pl", en: "/en" },
  rent: { ru: "/ru/rent", pl: "/pl/rent", en: "/en/rent" },
  landlord: { ru: "/ru/landlord", pl: "/pl/landlord", en: "/en/landlord" },
  partnership: { ru: "/ru/wspolpraca", pl: "/pl/wspolpraca", en: "/en/partnership" },
} as const;

function getLanguageLinks(pathname: string) {
  if (["/pl/polityka-prywatnosci", "/ru/privacy", "/privacy", "/en/privacy"].includes(pathname)) return { pl: "/pl/polityka-prywatnosci", ru: "/ru/privacy", en: "/en/privacy" };
  if (pathname === "/ru/rent" || pathname === "/rent" || pathname === "/pl/rent" || pathname === "/en/rent") return languageSwitcherMap.rent;
  if (pathname === "/ru/landlord" || pathname === "/landlord" || pathname === "/pl/landlord" || pathname === "/en/landlord") return languageSwitcherMap.landlord;
  if (pathname === "/ru/wspolpraca" || pathname === "/wspolpraca" || pathname === "/pl/wspolpraca" || pathname === "/en/partnership") return languageSwitcherMap.partnership;
  return languageSwitcherMap.home;
}


export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const privacyPage = pathname === "/ru/privacy" || pathname === "/privacy";
  const privacyMenuButtonRef = useRef<HTMLButtonElement>(null);
  const languageLinks = getLanguageLinks(pathname);
  const headerRef = useRef<HTMLElement | null>(null);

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
    <header id="header" ref={headerRef} className="fixed inset-x-0 top-0 z-50 transition" onKeyDown={privacyPage ? (event) => {
      if (event.key === "Escape" && mobileMenuOpen) { event.preventDefault(); setMobileMenuOpen(false); privacyMenuButtonRef.current?.focus(); }
    } : undefined}>
      <Container>
        <div className={privacyPage ? "flex h-16 items-center justify-between gap-2" : "flex h-16 items-center justify-between"}>
          <a href="/ru" className={privacyPage ? "flex min-w-0 items-center gap-2 min-[375px]:gap-3" : "flex items-center gap-3"}>
            <img src="/logo-header.png" alt="SERPAKOWSKI Nieruchomości" className={privacyPage ? "h-10 w-10 shrink-0 rounded-full object-cover min-[375px]:h-12 min-[375px]:w-12" : "h-12 w-12 rounded-full object-cover"} />
            <span className={privacyPage ? "font-serif text-base leading-tight tracking-wide text-white sm:text-lg md:text-xl xl:whitespace-nowrap" : "font-serif whitespace-nowrap text-base sm:text-lg md:text-xl tracking-wide text-white"}>SERPAKOWSKI Nieruchomości</span>
          </a>

          <nav aria-label={privacyPage ? "Основная навигация" : undefined} className={privacyPage ? "hidden xl:flex shrink-0 items-center gap-6 whitespace-nowrap text-sm text-neutral-200/80" : "hidden md:flex items-center gap-8 text-sm text-neutral-200/80"}>
            <a href="/ru#services" className="hover:text-white">Услуги</a>
            <a href="/ru/wspolpraca" className="hover:text-white">Сотрудничество</a>
            <a href="/ru#contact" className="hover:text-white">Контакты</a>

            <PublicLanguageSelector locale="ru" links={languageLinks} />

            <Button href="/ru#contact">Оставить заявку</Button>
          </nav>

          <button ref={privacyMenuButtonRef} type={privacyPage ? "button" : undefined} aria-label={privacyPage ? (mobileMenuOpen ? "Закрыть меню" : "Открыть меню") : undefined} aria-expanded={privacyPage ? mobileMenuOpen : undefined} aria-controls={privacyPage ? "privacy-mobile-menu" : undefined} onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className={privacyPage ? "grid h-11 w-11 shrink-0 place-items-center rounded-md text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300 xl:hidden" : "md:hidden text-white"}>☰</button>
        </div>
      </Container>
      {(mobileMenuOpen || privacyPage) && (
        <div id={privacyPage ? "privacy-mobile-menu" : undefined} hidden={privacyPage ? !mobileMenuOpen : undefined} onClick={privacyPage ? (event) => { if (event.target instanceof Element && event.target.closest("a[href]")) setMobileMenuOpen(false); } : undefined} className={privacyPage ? "max-h-[calc(100vh-4rem)] overflow-y-auto overscroll-contain border-t border-white/10 bg-[#0C2D3A]/95 backdrop-blur supports-[height:100dvh]:max-h-[calc(100dvh-4rem)] xl:hidden" : "md:hidden bg-[#0C2D3A]/95 backdrop-blur border-t border-white/10"}>
          <Container>
            <div className="py-4 flex flex-col gap-4 text-neutral-200/90">
              <a href="/ru#services" className="hover:text-white">Услуги</a>
              <a href="/ru/wspolpraca" className="hover:text-white">Сотрудничество</a>
              <a href="/ru#contact" className="hover:text-white">Контакты</a>

              <PublicLanguageSelector locale="ru" links={languageLinks} mobile />

              <Button href="/ru#contact" className="justify-center">Оставить заявку</Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
