import React from "react";
import { Container } from "./Container";
import { FooterCookieSettingsTrigger } from "../common/FooterCookieSettingsTrigger";

export function SiteFooterEn() {
  return (
    <footer className="py-12 bg-gradient-to-b from-transparent to-[#0A2530]">
      <Container>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-[20rem_repeat(3,minmax(0,1fr))] text-sm text-neutral-200/80">
          <div>
            <div className="flex items-center gap-3">
              <div aria-hidden="true" className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 ring-1 ring-white/15 shadow-[0_2px_8px_rgba(0,0,0,0.25)]" />
              <div className="font-serif text-white text-lg">SERPAKOWSKI Nieruchomości</div>
            </div>
            <div className="mt-4 flex items-center gap-4 text-neutral-200/80">
                            <a href="https://t.me/+48453053969" target="_blank" rel="noopener noreferrer" className="hover:text-white">Telegram</a>
            </div>
          </div>
          <nav aria-label="Footer navigation">
            <div className="text-white">Navigation</div>
            <ul className="mt-2 space-y-2">
              <li><a href="/en#uslugi-dodatkowe" className="hover:text-white">Services</a></li>
              <li><a href="/en/landlord" className="hover:text-white">For Landlords</a></li>
              <li><a href="/en/rent" className="hover:text-white">For Tenants</a></li>
              <li><a href="/en/partnership" className="hover:text-white">Partnership</a></li>
              <li><a href="/en/cennik" className="hover:text-white">Pricing</a></li>
              <li><a href="/en#contact" className="hover:text-white">Contact</a></li>
            </ul>
            <div className="mt-4 text-white">Rental services</div>
            <ul className="mt-2 space-y-2">
              <li><a href="/en/najem-solo" className="hover:text-white">Solo Plan</a></li>
              <li><a href="/en/najem-split" className="hover:text-white">Split Plan</a></li>
              <li><a href="/en/umowa-najmu" className="hover:text-white">Tailored Rental Agreement</a></li>
              <li><a href="/en/rzut-mieszkania" className="hover:text-white">2D Floor Plan</a></li>
              <li><a href="/en/spacer-3d" className="hover:text-white">3D Virtual Tour</a></li>
              <li><a href="/en/asystent-najmu" className="hover:text-white">Rental Assistance</a></li>
            </ul>
          </nav>
          <div>
            <div className="text-white">Contact</div>
            <ul className="mt-2 space-y-2">
              <li>Warsaw, Poland</li>
              <li><a href="mailto:kontakt@serpakowski.pl" className="hover:text-white">kontakt@serpakowski.pl</a></li>
              <li><a href="tel:+48453053969" className="hover:text-white">+48 453 053 969</a></li>
            </ul>
          </div>
          <div>
            <div className="text-white">Legal information</div>
            <ul className="mt-2 space-y-2">
              <li><a href="/en/privacy" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="/en/cookies" className="hover:text-white">Cookie Policy</a></li>
              <li><FooterCookieSettingsTrigger label="Cookie settings" /></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 text-[13px] leading-relaxed text-neutral-200/75">
          <div>NIP: 1133184502 • REGON: 543202915</div>
          <div>Mailing address: Nowy Świat 33/13, 00-029 Warsaw</div>
        </div>
        <div className="mt-10 text-xs text-neutral-200/60">© {new Date().getFullYear()} SERPAKOWSKI Nieruchomości. All rights reserved.</div>
      </Container>
    </footer>
  );
}
