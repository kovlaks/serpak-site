"use client";

import { useEffect, useState } from "react";
import { christmasGiftCampaign, isChristmasGiftExpired } from "../../lib/christmas-gift-campaign";
import styles from "./christmas-gift-ribbon.module.css";

const ribbonContent = {
  pl: {
    href: "/pl/boze-narodzenie",
    label: <span>Świąteczny prezent</span>,
  },
  ru: {
    href: "/ru/rozhdestvo",
    label: <span className={styles.russianLabel}>Рождественский <br />подарок</span>,
  },
  en: {
    href: "/en/christmas",
    label: <span>Christmas <br />present</span>,
  },
};

export default function ChristmasGiftRibbon({ locale = "pl" }: { locale?: keyof typeof ribbonContent }) {
  const [visible, setVisible] = useState(false);

  // Check in the browser before showing a promotion on cached pages.
  useEffect(() => {
    let timer: number | undefined;

    function checkExpiration() {
      window.clearTimeout(timer);
      const now = Date.now();
      const expired = isChristmasGiftExpired(now);
      setVisible(!expired);
      if (!expired) {
        timer = window.setTimeout(
          checkExpiration,
          Math.min(christmasGiftCampaign.expiresAt - now, 2_147_483_647),
        );
      }
    }

    checkExpiration();
    window.addEventListener("pageshow", checkExpiration);
    window.addEventListener("focus", checkExpiration);
    document.addEventListener("visibilitychange", checkExpiration);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pageshow", checkExpiration);
      window.removeEventListener("focus", checkExpiration);
      document.removeEventListener("visibilitychange", checkExpiration);
    };
  }, []);

  if (!visible) return null;

  const { href, label } = ribbonContent[locale];

  return (
    <div className={styles.ribbon}>
      <a
        href={href}
        className={styles.gift}
        onClick={(event) => {
          if (isChristmasGiftExpired()) {
            event.preventDefault();
            setVisible(false);
          }
        }}
      >
        <span aria-hidden="true" className={styles.icon} />
        {label}
      </a>
    </div>
  );
}
