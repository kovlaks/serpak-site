"use client";

import { useEffect, useState } from "react";
import { christmasGiftCampaign, isChristmasGiftExpired } from "../../lib/christmas-gift-campaign";
import styles from "./christmas-gift-ribbon.module.css";

export default function ChristmasGiftRibbon({ locale = "pl" }: { locale?: "pl" | "ru" }) {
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

  return (
    <div className={styles.ribbon}>
      <a
        href={locale === "ru" ? "/ru/rozhdestvo" : "/pl/boze-narodzenie"}
        className={styles.gift}
        onClick={(event) => {
          if (isChristmasGiftExpired()) {
            event.preventDefault();
            setVisible(false);
          }
        }}
      >
        <span aria-hidden="true" className={styles.icon} />
        {locale === "ru" ? (
          <span className={styles.russianLabel}>Рождественский <br />подарок</span>
        ) : (
          <span>Świąteczny prezent</span>
        )}
      </a>
    </div>
  );
}
