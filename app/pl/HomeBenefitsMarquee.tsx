"use client";

import { useState } from "react";
import styles from "./home.module.css";

const benefits = [
  { headline: "12 rat", subtitle: "BEZ ODSETEK" },
  { headline: "Do 100%", subtitle: "RABATU PRZY ZMIANIE NAJEMCY" },
  { headline: "14 dni", subtitle: "WSPARCIA PO WYNAJMIE" },
  { headline: "Indywidualna", subtitle: "UMOWA NAJMU" },
  { headline: "2 modele", subtitle: "PŁATNOŚCI PROWIZJI" },
  { headline: "5%", subtitle: "ASYSTENT NAJMU · MIESIĘCZNIE", paidExtra: true },
  { headline: "2D", subtitle: "PLAN MIESZKANIA", paidExtra: true },
  { headline: "3D", subtitle: "WIRTUALNY SPACER", paidExtra: true },
  { headline: "Panel właściciela", subtitle: "WSZYSTKO O NAJMIE" },
];

export default function HomeBenefitsMarquee() {
  const [touchHeld, setTouchHeld] = useState(false);

  return (
    <section
      id="services"
      aria-label="Korzyści i usługi wynajmu"
      className={`scroll-mt-20 ${styles.marquee}`}
      data-touch-held={touchHeld || undefined}
      onPointerDown={(event) => {
        if (event.pointerType === "touch" && event.isPrimary) {
          setTouchHeld(true);
        }
      }}
      onLostPointerCapture={(event) => {
        if (event.pointerType === "touch" && event.isPrimary) setTouchHeld(false);
      }}
    >
      <label className={styles.marqueePause}>
        <input type="checkbox" className="accent-amber-300" />
        Wstrzymaj animację korzyści
      </label>

      <div tabIndex={0} className={styles.marqueeViewport}>
        <div className={styles.marqueeTrack}>
          {[false, true].map((duplicate) => (
            <ul
              key={duplicate ? "duplicate" : "original"}
              role="list"
              aria-hidden={duplicate || undefined}
              className={styles.marqueeSequence}
            >
              {benefits.map(({ headline, subtitle, paidExtra }) => (
                <li key={headline} className={styles.marqueeItem}>
                  <span className="font-serif text-[1.75rem] leading-tight text-amber-300 sm:text-4xl">{headline}</span>
                  <span className="text-xs font-semibold tracking-wider text-neutral-100">{subtitle}</span>
                  {paidExtra && <span className="text-[0.6875rem] leading-4 text-neutral-200">Dodatkowa usługa płatna</span>}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
