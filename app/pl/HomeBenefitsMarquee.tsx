"use client";

import { useState } from "react";
import styles from "./home.module.css";

const benefits = [
  {
    pl: ["12 rat", "BEZ ODSETEK"],
    ru: ["12 платежей", "БЕЗ ПРОЦЕНТОВ"],
    en: ["12 instalments", "INTEREST-FREE"],
  },
  {
    pl: ["Do 100%", "RABATU PRZY ZMIANIE NAJEMCY"],
    ru: ["До 100%", "СКИДКИ ПРИ ЗАМЕНЕ АРЕНДАТОРА"],
    en: ["Up to 100%", "DISCOUNT ON TENANT REPLACEMENT"],
  },
  {
    pl: ["14 dni", "WSPARCIA PO WYNAJMIE"],
    ru: ["14 дней", "ПОДДЕРЖКИ ПОСЛЕ СДАЧИ"],
    en: ["14 days", "SUPPORT AFTER LETTING"],
  },
  {
    pl: ["Indywidualna", "UMOWA NAJMU"],
    ru: ["Индивидуальный", "ДОГОВОР АРЕНДЫ"],
    en: ["Tailored", "RENTAL AGREEMENT"],
  },
  {
    pl: ["2 modele", "PŁATNOŚCI PROWIZJI"],
    ru: ["2 способа", "ОПЛАТЫ КОМИССИИ"],
    en: ["2 options", "COMMISSION PAYMENT"],
  },
  {
    pl: ["5%", "ASYSTENT NAJMU · MIESIĘCZNIE"],
    ru: ["5%", "СОПРОВОЖДЕНИЕ АРЕНДЫ · ЕЖЕМЕСЯЧНО"],
    en: ["5%", "RENTAL ASSISTANCE · MONTHLY"],
    paidExtra: true,
  },
  {
    pl: ["2D", "PLAN MIESZKANIA"],
    ru: ["2D", "ПЛАНИРОВКА КВАРТИРЫ"],
    en: ["2D", "FLOOR PLAN"],
  },
  {
    pl: ["3D", "WIRTUALNY SPACER"],
    ru: ["3D", "ВИРТУАЛЬНЫЙ ТУР"],
    en: ["3D", "VIRTUAL TOUR"],
  },
  {
    pl: ["Panel właściciela", "WSZYSTKO O NAJMIE"],
    ru: ["Кабинет собственника", "ВСЯ ИНФОРМАЦИЯ ОБ АРЕНДЕ"],
    en: ["Owner Portal", "ALL YOUR RENTAL INFORMATION"],
  },
];

const copy = {
  pl: {
    label: "Korzyści i usługi wynajmu",
    pause: "Wstrzymaj animację korzyści",
    paidExtra: "Dodatkowa usługa płatna",
  },
  ru: {
    label: "Преимущества и услуги",
    pause: "Приостановить анимацию преимуществ",
    paidExtra: "Дополнительная платная услуга",
  },
  en: {
    label: "Rental benefits and services",
    pause: "Pause benefits animation",
    paidExtra: "Additional paid service",
  },
};

export default function HomeBenefitsMarquee({ locale = "pl" }: { locale?: keyof typeof copy }) {
  const text = copy[locale];
  const [touchHeld, setTouchHeld] = useState(false);

  return (
    <section
      id="services"
      aria-label={text.label}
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
        {text.pause}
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
              {benefits.map((benefit) => {
                const [headline, subtitle] = benefit[locale];
                return (
                  <li key={headline} className={styles.marqueeItem}>
                    <span className="font-serif text-[1.75rem] leading-tight text-amber-300 sm:text-4xl">{headline}</span>
                    <span className="text-xs font-semibold tracking-wider text-neutral-100">{subtitle}</span>
                    {benefit.paidExtra && <span className="text-[0.6875rem] leading-4 text-neutral-200">{text.paidExtra}</span>}
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
