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
    languageTitles: { pl: "Aktualny język", ru: "Rosyjski", en: "English" },
    inquiry: "Zgłoś mieszkanie",
    rent: "Dla najemców",
    partnership: "Współpraca",
  },
  ru: {
    navigation: "Основная навигация",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
    languageTitles: { pl: "Польский", ru: "Текущий язык", en: "Английский" },
    inquiry: "Сдать квартиру",
    rent: "Арендаторам",
    partnership: "Сотрудничество",
  },
  en: {
    navigation: "Primary navigation",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    languageTitles: { pl: "Polish", ru: "Russian", en: "Current language" },
    inquiry: "List Your Property",
    rent: "For Tenants",
    partnership: "Partnership",
  },
};

const languages = ["pl", "ru", "en"] as const;
const mobileLanguageClass = "inline-flex min-h-11 min-w-11 items-center justify-center";

function getLanguageLinks(pathname: string) {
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
  const hasNavigationLabels = homepage || russianService;
  const inquiryHref = homepage ? "#contact" : `/${locale}#contact`;
  const inquiryLabel = hasNavigationLabels ? copy.inquiry : "Zostaw zgłoszenie";
  const MobileMenu = homepage ? "nav" : "div";

  function renderLanguageLinks(mobile = false) {
    return languages.map((language, index) => {
      const current = language === locale;
      const color = current ? "text-white" : "text-white/80 hover:text-white";

      return (
        <React.Fragment key={language}>
          {index > 0 && <span className="text-white/30">/</span>}
          <a
            href={languageLinks[language]}
            className={`text-xs uppercase tracking-widest ${color}${mobile && homepage ? ` ${mobileLanguageClass}` : ""}`}
            aria-current={current ? "true" : undefined}
            title={copy.languageTitles[language]}
          >
            {language.toUpperCase()}
          </a>
        </React.Fragment>
      );
    });
  }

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
          <a href={languageSwitcherMap.home[locale]} aria-label={homepage ? "SERPAKOWSKI Nieruchomości" : undefined} className={homepage ? "flex min-w-0 items-center gap-2 min-[375px]:gap-3" : "flex items-center gap-3"}>
            <img src="/logo-header.png" alt="SERPAKOWSKI Nieruchomości" className={homepage ? "h-10 w-10 shrink-0 rounded-full object-cover min-[375px]:h-12 min-[375px]:w-12" : "h-12 w-12 rounded-full object-cover"} />
            <span className={homepage ? "font-serif text-base leading-tight tracking-wide text-white sm:text-lg md:text-xl xl:whitespace-nowrap" : "font-serif whitespace-nowrap text-base sm:text-lg md:text-xl tracking-wide text-white"}>
              SERPAKOWSKI Nieruchomości
            </span>
          </a>

          <nav
            aria-label={hasNavigationLabels ? copy.navigation : undefined}
            className={homepage ? `hidden xl:flex shrink-0 items-center ${locale === "ru" ? "gap-6" : "gap-8"} whitespace-nowrap text-sm text-neutral-200/80` : "hidden md:flex items-center gap-8 text-sm text-neutral-200/80"}
          >
            {links.map(({ href, label }) => (
              <a key={href} href={href} className="hover:text-white">
                {label}
              </a>
            ))}

            <div className="flex items-center gap-3">
              {renderLanguageLinks()}
            </div>

            <Button href={inquiryHref}>{inquiryLabel}</Button>
          </nav>

          <button
            ref={menuButtonRef}
            type={hasNavigationLabels ? "button" : undefined}
            aria-label={hasNavigationLabels ? (mobileMenuOpen ? copy.closeMenu : copy.openMenu) : undefined}
            aria-expanded={hasNavigationLabels ? mobileMenuOpen : undefined}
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
          aria-label={homepage ? copy.navigation : undefined}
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
                {renderLanguageLinks(true)}
              </div>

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
