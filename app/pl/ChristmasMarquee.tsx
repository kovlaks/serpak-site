"use client";

import { useEffect, useState } from "react";
import { christmasGiftCampaign, isChristmasGiftExpired } from "../../lib/christmas-gift-campaign";
import type { ChristmasMarqueeContent } from "./christmas-marquee-copy";
import styles from "./christmas-marquee.module.css";

export default function ChristmasMarquee({ content }: { content: ChristmasMarqueeContent }) {
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [touchHeld, setTouchHeld] = useState(false);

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
    <section
      aria-label={content.label}
      className={styles.marquee}
      data-paused={paused || touchHeld || undefined}
    >
      <div className={styles.ornaments} aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => <span key={index} className={styles.ornament} />)}
      </div>
      <a
        href={content.href}
        aria-label={content.cta.join(" ")}
        aria-description={`${paused ? content.resume : content.pause} (Spacja)`}
        className={styles.link}
        onClick={(event) => {
          if (isChristmasGiftExpired()) {
            event.preventDefault();
            setVisible(false);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === " " && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            event.preventDefault();
            if (!event.repeat) setPaused((previous) => !previous);
          }
        }}
        onPointerDown={(event) => {
          if (event.pointerType === "touch" && event.isPrimary) setTouchHeld(true);
        }}
        onLostPointerCapture={(event) => {
          if (event.pointerType === "touch" && event.isPrimary) setTouchHeld(false);
        }}
      >
        <div className={styles.viewport}>
          <div className={styles.track}>
            {[false, true].map((duplicate) => (
              <ul
                key={duplicate ? "duplicate" : "original"}
                role="list"
                aria-hidden={duplicate || undefined}
                className={styles.sequence}
              >
                {content.items.map((item, index) => (
                  <li key={index} className={styles.item} aria-hidden={item === "cta" || undefined}>
                    {item === "cta" ? (
                      <span className={styles.cta}>{content.cta.join("\n")}</span>
                    ) : (
                      <span className={styles.phrase}>
                        <span className={`font-serif ${styles.title}`}>{item.title}</span>
                        <span className={styles.subtitle}>{item.subtitle}</span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </a>
    </section>
  );
}
