import React from "react";
import { Container } from "./Container";
import { FooterCookieSettingsTrigger } from "../common/FooterCookieSettingsTrigger";

const footerText = {
  pl: {
    navigation: "Nawigacja dodatkowa",
    pricing: "Cennik usług",
    rent: "Dla najemców",
    partnership: "Współpraca",
    propertyNumber: "Numer oferty",
    contact: "Kontakt",
    location: "Warszawa, Polska",
    legal: "Informacje prawne",
    privacy: "Polityka prywatności",
    privacyHref: "/pl/polityka-prywatnosci",
    cookies: "Polityka cookies",
    cookiesHref: "/pl/polityka-cookies",
    cookieSettings: "Ustawienia cookies",
    address: "Adres korespondencyjny:",
    copyright: "Wszelkie prawa zastrzeżone.",
  },
  ru: {
    navigation: "Дополнительная навигация",
    pricing: "Стоимость услуг",
    rent: "Арендаторам",
    partnership: "Сотрудничество",
    propertyNumber: "Номер объекта",
    contact: "Контакты",
    location: "Варшава, Польша",
    legal: "Правовая информация",
    privacy: "Политика конфиденциальности",
    privacyHref: "/ru/privacy",
    cookies: "Политика использования cookie",
    cookiesHref: "/ru/cookies",
    cookieSettings: "Настройки cookie",
    address: "Адрес для корреспонденции:",
    copyright: "Все права защищены.",
  },
  en: {
    navigation: "Footer navigation",
    pricing: "Pricing",
    rent: "For Tenants",
    partnership: "Partnership",
    propertyNumber: "Property Reference Number",
    contact: "Contact",
    location: "Warsaw, Poland",
    legal: "Legal Information",
    privacy: "Privacy Policy",
    privacyHref: "/en/privacy",
    cookies: "Cookie Policy",
    cookiesHref: "/en/cookies",
    cookieSettings: "Cookie Settings",
    address: "Correspondence address:",
    copyright: "All rights reserved.",
  },
};

export function SiteFooterPl({
  homepage = false,
  locale = "pl",
}: { homepage: true; locale?: keyof typeof footerText } | { homepage?: false; locale?: "pl" | "ru" }) {
  const copy = footerText[locale];
  const isRussian = locale === "ru";

  return (
    <footer className="py-12 bg-gradient-to-b from-transparent to-[#0A2530]">
      <Container>
        <div className={homepage ? "grid grid-cols-2 gap-8 text-sm text-neutral-200/80 lg:grid-cols-[1.4fr_0.85fr_1.15fr_1fr]" : "grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-sm text-neutral-200/80"}>
          <div className={homepage ? "col-span-2 lg:col-span-1" : undefined}>
            <div className="flex items-center gap-3">
              {homepage ? (
                <img src="/logo-header.png" alt="" width={40} height={40} loading="lazy" className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-white/15 shadow-[0_2px_8px_rgba(0,0,0,0.25)]" />
              ) : (
                <div
                  aria-hidden="true"
                  className="h-10 w-10 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 ring-1 ring-white/15 shadow-[0_2px_8px_rgba(0,0,0,0.25)]"
                />
              )}
              <div className={homepage ? "font-serif text-white text-lg" : "font-serif text-white text-lg whitespace-nowrap"}>SERPAKOWSKI Nieruchomości</div>
            </div>
            <div className="mt-4 flex items-center gap-4 text-neutral-200/80">
                            <a href="https://t.me/+48453053969" target="_blank" rel="noopener noreferrer" className="hover:text-white">Telegram</a>
            </div>
          </div>
          {homepage ? (
            <nav aria-label={copy.navigation}>
              <ul className="space-y-2">
                <li><a id="dla-najemcow" href={`/${locale}/rent`} className="scroll-mt-20 hover:text-white">{copy.rent}</a></li>
                <li><a id="wspolpraca" href={locale === "en" ? "/en/partnership" : `/${locale}/wspolpraca`} className="scroll-mt-20 hover:text-white">{copy.partnership}</a></li>
                <li><a href={`/${locale}/cennik`} className="hover:text-white">{copy.pricing}</a></li>
                <li><a href="#numer-oferty" className="hover:text-white">{copy.propertyNumber}</a></li>
                <li><a href="#contact" className="hover:text-white">{copy.contact}</a></li>
              </ul>
            </nav>
          ) : (
            <div>
              <div className="text-white">{isRussian ? "Навигация" : "Nawigacja"}</div>
              <ul className="mt-2 space-y-2">
                <li><a href={isRussian ? "/ru#najem-split" : "/pl#services"} className="hover:text-white">{isRussian ? "Услуги" : "Usługi"}</a></li>
                <li><a href={`/${locale}/wspolpraca`} className="hover:text-white">{copy.partnership}</a></li>
                <li><a href={`/${locale}/cennik`} className="hover:text-white">{copy.pricing}</a></li>
                <li><a href={`/${locale}#contact`} className="hover:text-white">{copy.contact}</a></li>
              </ul>
            </div>
          )}
          <div>
            <div className="text-white">{copy.contact}</div>
            <ul className="mt-2 space-y-2">
              <li>{copy.location}</li>
              <li><a href="mailto:kontakt@serpakowski.pl" className={homepage ? "[overflow-wrap:anywhere] hover:text-white" : "hover:text-white"}>kontakt@serpakowski.pl</a></li>
              <li><a href="tel:+48453053969" className="hover:text-white">+48 453 053 969</a></li>
            </ul>
          </div>
          <div className={homepage ? "col-span-2 lg:col-span-1" : undefined}>
            <div className="text-white">{copy.legal}</div>
            <ul className={homepage ? "mt-2 flex flex-wrap gap-x-4 gap-y-2 lg:block lg:space-y-2" : "mt-2 space-y-2"}>
              <li><a href={copy.privacyHref} className="hover:text-white">{copy.privacy}</a></li>
              <li><a href={copy.cookiesHref} className="hover:text-white">{copy.cookies}</a></li>
              <li><FooterCookieSettingsTrigger label={copy.cookieSettings} /></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 text-[13px] leading-relaxed text-neutral-200/75">
          <div>NIP: 1133184502 • REGON: 543202915</div>
          <div>{copy.address} ul. Nowy Świat 33/13, 00-029 Warszawa</div>
        </div>
        <div className="mt-10 text-xs text-neutral-200/60">© {new Date().getFullYear()} SERPAKOWSKI Nieruchomości. {copy.copyright}</div>
      </Container>
    </footer>
  );
}
