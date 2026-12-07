import React from "react";
import { Container } from "./Container";
import { FooterCookieSettingsTrigger } from "../common/FooterCookieSettingsTrigger";
import styles from "../../app/pl/home-footer.module.css";

export function SiteFooterPl({ lookup }: { lookup?: React.ReactNode }) {
  const homepage = lookup !== undefined;

  return (
    <footer className={homepage ? `${styles.footer} py-8 sm:py-10` : "py-12 bg-gradient-to-b from-transparent to-[#0A2530]"}>
      <Container>
        <div className={homepage ? "grid grid-cols-2 gap-x-4 gap-y-6 text-sm sm:gap-x-6 lg:grid-cols-[1.4fr_0.85fr_1.15fr_1fr]" : "grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-sm text-neutral-200/80"}>
          <div className={homepage ? "col-span-2 lg:col-span-1" : undefined}>
            <div className="flex items-center gap-3">
              {homepage ? (
                <img src="/logo.png" alt="" width={44} height={44} loading="lazy" className={`shrink-0 rounded-full object-cover ${styles.logo}`} />
              ) : (
                <div
                  aria-hidden="true"
                  className="h-10 w-10 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 ring-1 ring-white/15 shadow-[0_2px_8px_rgba(0,0,0,0.25)]"
                />
              )}
              <div className={homepage ? `font-serif text-base leading-tight xl:text-lg ${styles.brand}` : "font-serif text-white text-lg whitespace-nowrap"}>SERPAKOWSKI Nieruchomości</div>
            </div>
            <div className={homepage ? "mt-2" : "mt-4 flex items-center gap-4 text-neutral-200/80"}>
                            <a href="https://t.me/+48453053969" target="_blank" rel="noopener noreferrer" className="hover:text-white">Telegram</a>
            </div>
          </div>
          {homepage ? (
            <nav aria-label="Nawigacja dodatkowa">
              <ul className="space-y-2">
                <li><a id="dla-najemcow" href="/pl/rent" className="scroll-mt-20 hover:text-white">Dla najemców</a></li>
                <li><a id="wspolpraca" href="/pl/wspolpraca" className="scroll-mt-20 hover:text-white">Współpraca</a></li>
                <li><a href="#numer-oferty" className="hover:text-white">Numer oferty</a></li>
                <li><a href="#contact" className="hover:text-white">Kontakt</a></li>
              </ul>
            </nav>
          ) : (
            <div>
              <div className="text-white">Nawigacja</div>
              <ul className="mt-2 space-y-2">
                <li><a href="/pl#services" className="hover:text-white">Usługi</a></li>
                <li><a href="/pl/wspolpraca" className="hover:text-white">Współpraca</a></li>
                <li><a href="/pl#contact" className="hover:text-white">Kontakt</a></li>
              </ul>
            </div>
          )}
          <div>
            <div className="text-white">Kontakt</div>
            <ul className="mt-2 space-y-2">
              <li>Warszawa, Polska</li>
              <li><a href="mailto:kontakt@serpakowski.pl" className={homepage ? "[overflow-wrap:anywhere] hover:text-white" : "hover:text-white"}>kontakt@serpakowski.pl</a></li>
              <li><a href="tel:+48453053969" className="hover:text-white">+48 453 053 969</a></li>
            </ul>
          </div>
          <div className={homepage ? "col-span-2 lg:col-span-1" : undefined}>
            <div className="text-white">Informacje prawne</div>
            <ul className={homepage ? "mt-2 flex flex-wrap gap-x-4 gap-y-2 lg:block lg:space-y-2" : "mt-2 space-y-2"}>
              <li><a href="/pl/polityka-prywatnosci" className="hover:text-white">Polityka prywatności</a></li>
              <li><a href="/pl/polityka-cookies" className="hover:text-white">Polityka cookies</a></li>
              <li><FooterCookieSettingsTrigger label="Ustawienia cookies" /></li>
            </ul>
          </div>
        </div>
        {lookup}
        <div className={homepage ? `mt-6 pt-4 text-[13px] leading-relaxed ${styles.legal}` : "mt-8 text-[13px] leading-relaxed text-neutral-200/75"}>
          <div>NIP: 1133184502 • REGON: 543202915</div>
          <div>Adres korespondencyjny: ul. Nowy Świat 33/13, 00-029 Warszawa</div>
        </div>
        <div className={homepage ? "mt-3 text-[13px]" : "mt-10 text-xs text-neutral-200/60"}>© {new Date().getFullYear()} SERPAKOWSKI Nieruchomości. Wszelkie prawa zastrzeżone.</div>
      </Container>
    </footer>
  );
}
