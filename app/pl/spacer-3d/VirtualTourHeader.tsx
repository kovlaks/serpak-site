"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "../../../components/layout/Button";
import { Container } from "../../../components/layout/Container";
import { PublicLanguageSelector, type PublicLanguage } from "../../../components/layout/PublicLanguageSelector";

const text = {
  pl: {
    navigation: "Nawigacja główna",
    services: "Zakres usług",
    partnership: "Współpraca",
    partnershipPath: "/pl/wspolpraca",
    contact: "Kontakt",
    inquiry: "Zostaw zgłoszenie",
    openMenu: "Otwórz menu",
    closeMenu: "Zamknij menu",
  },
  ru: {
    navigation: "Основная навигация",
    services: "Услуги",
    partnership: "Сотрудничество",
    partnershipPath: "/ru/wspolpraca",
    contact: "Контакты",
    inquiry: "Оставить заявку",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
  },
  en: {
    navigation: "Primary navigation",
    services: "Services",
    partnership: "Partnership",
    partnershipPath: "/en/partnership",
    contact: "Contact",
    inquiry: "Submit request",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
  },
} satisfies Record<PublicLanguage, Record<string, string>>;

const languageLinks = { pl: "/pl/spacer-3d", ru: "/ru/spacer-3d", en: "/en/spacer-3d" };
const mobileNavigationId = "virtual-tour-mobile-navigation";
const focusClass = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300";

export function VirtualTourHeader({ locale }: { locale: PublicLanguage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const copy = text[locale];
  const contactAnchor = locale === "en" ? "#contact" : "#kontakt";
  const links = [
    { href: locale === "en" ? "#details" : "#szczegoly", label: copy.services },
    { href: copy.partnershipPath, label: copy.partnership },
    { href: contactAnchor, label: copy.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      const header = headerRef.current;
      if (!header) return;
      if (window.scrollY > 10)
        header.classList.add("bg-[#0C2D3A]/70", "backdrop-blur", "ring-1", "ring-white/10");
      else header.classList.remove("bg-[#0C2D3A]/70", "backdrop-blur", "ring-1", "ring-white/10");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Match the existing compact header breakpoint used on the homepages.
    const desktop = window.matchMedia("(min-width: 1280px)");
    const onBreakpointChange = () => {
      if (desktop.matches) setMobileMenuOpen(false);
    };
    desktop.addEventListener("change", onBreakpointChange);

    return () => {
      window.removeEventListener("scroll", onScroll);
      desktop.removeEventListener("change", onBreakpointChange);
    };
  }, []);

  return (
    <header
      id="header"
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 transition motion-reduce:transition-none"
      onKeyDown={(event) => {
        if (event.key === "Escape" && mobileMenuOpen) {
          event.preventDefault();
          setMobileMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-2">
          <a
            href={`/${locale}`}
            aria-label="SERPAKOWSKI Nieruchomości"
            className={`flex min-h-11 min-w-0 items-center gap-2 min-[375px]:gap-3 ${focusClass}`}
          >
            <img src="/logo-header.png" alt="SERPAKOWSKI Nieruchomości" className="h-10 w-10 shrink-0 rounded-full object-cover min-[375px]:h-12 min-[375px]:w-12" />
            <span className="font-serif text-base leading-tight tracking-wide text-white sm:text-lg md:text-xl xl:whitespace-nowrap">
              SERPAKOWSKI Nieruchomości
            </span>
          </a>
          <nav aria-label={copy.navigation} className="hidden shrink-0 items-center gap-6 [&_button]:min-h-11 whitespace-nowrap text-sm text-neutral-200/80 xl:flex">
            {links.map(({ href, label }) => (
              <a key={href} href={href} className={`inline-flex min-h-11 items-center hover:text-white ${focusClass}`}>{label}</a>
            ))}
            <PublicLanguageSelector locale={locale} links={languageLinks} />
            <Button href={contactAnchor} className={`min-h-11 ${focusClass}`}>{copy.inquiry}</Button>
          </nav>
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={mobileMenuOpen ? copy.closeMenu : copy.openMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileNavigationId}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className={`grid h-11 w-11 shrink-0 place-items-center rounded-md text-white xl:hidden ${focusClass}`}
          >
            ☰
          </button>
        </div>
      </Container>
      <nav
        id={mobileNavigationId}
        aria-label={copy.navigation}
        hidden={!mobileMenuOpen}
        onClick={(event) => {
          const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
          if (!link) return;
          setMobileMenuOpen(false);
          const href = link.getAttribute("href");
          if (href?.startsWith("#")) {
            // The native anchor performs scrolling; move keyboard focus out of
            // the now-hidden navigation and onto the destination section.
            requestAnimationFrame(() => document.getElementById(href.slice(1))?.focus({ preventScroll: true }));
          }
        }}
        className="max-h-[calc(100vh-4rem)] overflow-y-auto overscroll-contain border-t border-white/10 bg-[#0C2D3A]/95 backdrop-blur supports-[height:100dvh]:max-h-[calc(100dvh-4rem)] xl:hidden"
      >
        <Container>
          <div className="flex flex-col gap-1 py-4 text-neutral-200/90">
            {links.map(({ href, label }) => (
              <a key={href} href={href} className={`flex min-h-11 items-center hover:text-white ${focusClass}`}>{label}</a>
            ))}
            <PublicLanguageSelector locale={locale} links={languageLinks} mobile />
            <Button href={contactAnchor} className={`justify-center ${focusClass}`}>{copy.inquiry}</Button>
          </div>
        </Container>
      </nav>
    </header>
  );
}
