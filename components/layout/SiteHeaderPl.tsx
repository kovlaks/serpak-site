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

const defaultNavigation = [
  { href: "/pl#services", label: "Usługi" },
  { href: "/pl/wspolpraca", label: "Współpraca" },
  { href: "/pl#contact", label: "Kontakt" },
];

const russianServiceNavigation = [
  { href: "/ru#najem-split", label: "Услуги" },
  { href: "/ru/wspolpraca", label: "Сотрудничество" },
  { href: "/ru#contact", label: "Контакты" },
];

const russianServicePaths = [
  "/ru/najem-solo",
  "/ru/najem-split",
  "/ru/asystent-najmu",
  "/ru/spacer-3d",
  "/ru/rzut-mieszkania",
  "/ru/umowa-najmu",
];

const homepageNavigation = [
  { href: "#najem-split", pl: "Najem Split", ru: "Тариф Split", en: "Split Plan" },
  { href: "#strefa-najmu", pl: "Strefa Najmu", ru: "Личный кабинет", en: "Rental Portal" },
  { href: "#jak-to-dziala", pl: "Jak to działa", ru: "Как это работает", en: "How It Works" },
  { href: "#faq", pl: "FAQ", ru: "Вопросы", en: "FAQ" },
  { href: "#contact", pl: "Kontakt", ru: "Контакты", en: "Contact" },
];

const headerText = {
  pl: {
    navigation: "Nawigacja główna",
    openMenu: "Otwórz menu",
    closeMenu: "Zamknij menu",
    inquiry: "Zgłoś mieszkanie",
    rent: "Dla najemców",
    partnership: "Współpraca",
  },
  ru: {
    navigation: "Основная навигация",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
    inquiry: "Сдать квартиру",
    rent: "Арендаторам",
    partnership: "Сотрудничество",
  },
  en: {
    navigation: "Primary navigation",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    inquiry: "List Your Property",
    rent: "For Tenants",
    partnership: "Partnership",
  },
};

function getLanguageLinks(pathname: string) {
  if (["/pl/polityka-prywatnosci", "/ru/privacy", "/privacy", "/en/privacy"].includes(pathname)) return { pl: "/pl/polityka-prywatnosci", ru: "/ru/privacy", en: "/en/privacy" };
  if (pathname === "/ru/rent" || pathname === "/rent" || pathname === "/pl/rent" || pathname === "/en/rent") return languageSwitcherMap.rent;
  if (pathname === "/ru/landlord" || pathname === "/landlord" || pathname === "/pl/landlord" || pathname === "/en/landlord") return languageSwitcherMap.landlord;
  if (pathname === "/ru/wspolpraca" || pathname === "/wspolpraca" || pathname === "/pl/wspolpraca" || pathname === "/en/partnership") return languageSwitcherMap.partnership;
  return languageSwitcherMap.home;
}


export function SiteHeaderPl({
  homepage = false,
  locale = "pl",
}: { homepage: true; locale?: keyof typeof headerText } | { homepage?: false; locale?: "pl" | "ru" }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const privacyPage = pathname === "/pl/polityka-prywatnosci";
  const compactHeader = homepage || privacyPage;
  const russianService = !homepage && locale === "ru";
  const servicePath = russianService && russianServicePaths.includes(pathname) ? pathname.slice(3) : null;
  const languageLinks = servicePath
    ? { ru: pathname, pl: `/pl${servicePath}`, en: `/en${servicePath}` }
    : getLanguageLinks(pathname);
  const headerRef = useRef<HTMLElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const copy = headerText[locale];
  const links = homepage
    ? homepageNavigation.map(({ href, ...labels }) => ({ href, label: labels[locale] }))
    : russianService ? russianServiceNavigation : defaultNavigation;
  const hasNavigationLabels = compactHeader || russianService;
  const inquiryHref = homepage ? "#contact" : `/${locale}#contact`;
  const inquiryLabel = homepage || russianService ? copy.inquiry : "Zostaw zgłoszenie";
  const MobileMenu = compactHeader ? "nav" : "div";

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
      onKeyDown={compactHeader ? (event) => {
        if (event.key === "Escape" && mobileMenuOpen) {
          event.preventDefault();
          setMobileMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      } : undefined}
    >
      <Container>
        <div className={`flex h-16 items-center justify-between${compactHeader ? " gap-2" : ""}`}>
          <a href={languageSwitcherMap.home[locale]} aria-label={compactHeader ? "SERPAKOWSKI Nieruchomości" : undefined} className={compactHeader ? "flex min-w-0 items-center gap-2 min-[375px]:gap-3" : "flex items-center gap-3"}>
            <img src="/logo-header.png" alt="SERPAKOWSKI Nieruchomości" className={compactHeader ? "h-10 w-10 shrink-0 rounded-full object-cover min-[375px]:h-12 min-[375px]:w-12" : "h-12 w-12 rounded-full object-cover"} />
            <span className={compactHeader ? "font-serif text-base leading-tight tracking-wide text-white sm:text-lg md:text-xl xl:whitespace-nowrap" : "font-serif whitespace-nowrap text-base sm:text-lg md:text-xl tracking-wide text-white"}>
              SERPAKOWSKI Nieruchomości
            </span>
          </a>

          <nav
            aria-label={hasNavigationLabels ? copy.navigation : undefined}
            className={compactHeader ? `hidden xl:flex shrink-0 items-center ${locale === "ru" ? "gap-6" : "gap-8"} whitespace-nowrap text-sm text-neutral-200/80` : "hidden md:flex items-center gap-8 text-sm text-neutral-200/80"}
          >
            {links.map(({ href, label }) => (
              <a key={href} href={href} className="hover:text-white">
                {label}
              </a>
            ))}

            <PublicLanguageSelector locale={locale} links={languageLinks} />

            <Button href={inquiryHref}>{inquiryLabel}</Button>
          </nav>

          <button
            ref={menuButtonRef}
            type={hasNavigationLabels ? "button" : undefined}
            aria-label={hasNavigationLabels ? (mobileMenuOpen ? copy.closeMenu : copy.openMenu) : undefined}
            aria-expanded={hasNavigationLabels ? mobileMenuOpen : undefined}
            aria-controls={homepage ? "homepage-mobile-menu" : privacyPage ? "privacy-mobile-menu" : undefined}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className={compactHeader ? "grid h-11 w-11 shrink-0 place-items-center rounded-md text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-300 xl:hidden" : "md:hidden text-white"}
          >
            ☰
          </button>
        </div>
      </Container>
      {(compactHeader || mobileMenuOpen) && (
        <MobileMenu
          id={homepage ? "homepage-mobile-menu" : privacyPage ? "privacy-mobile-menu" : undefined}
          aria-label={compactHeader ? copy.navigation : undefined}
          hidden={compactHeader ? !mobileMenuOpen : undefined}
          onClick={compactHeader ? (event) => {
            if (event.target instanceof Element && event.target.closest("a[href]")) {
              setMobileMenuOpen(false);
            }
          } : undefined}
          className={compactHeader ? "max-h-[calc(100vh-4rem)] overflow-y-auto overscroll-contain border-t border-white/10 bg-[#0C2D3A]/95 backdrop-blur supports-[height:100dvh]:max-h-[calc(100dvh-4rem)] xl:hidden" : "md:hidden bg-[#0C2D3A]/95 backdrop-blur border-t border-white/10"}
        >
          <Container>
            <div className={compactHeader ? "flex flex-col gap-1 py-4 text-neutral-200/90 [&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-amber-300" : "py-4 flex flex-col gap-4 text-neutral-200/90"}>
              {links.map(({ href, label }) => (
                <a key={href} href={href} className={compactHeader ? "flex min-h-11 items-center hover:text-white" : "hover:text-white"}>{label}</a>
              ))}

              <PublicLanguageSelector locale={locale} links={languageLinks} mobile />

              {homepage ? (
                <>
                  <Button href="#contact" className="justify-center">{copy.inquiry}</Button>
                  <a href={languageSwitcherMap.rent[locale]} className="flex min-h-11 items-center hover:text-white">{copy.rent}</a>
                  <a href={languageSwitcherMap.partnership[locale]} className="flex min-h-11 items-center hover:text-white">{copy.partnership}</a>
                </>
              ) : <Button href={inquiryHref} className="justify-center">{inquiryLabel}</Button>}
            </div>
          </Container>
        </MobileMenu>
      )}
    </header>
  );
}
