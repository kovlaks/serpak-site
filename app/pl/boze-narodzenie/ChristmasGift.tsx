import type { ReactNode } from "react";
import { ChristmasFloorPlan, type ChristmasFloorPlanContent } from "./ChristmasFloorPlan";
import styles from "./christmas-gift.module.css";

type ChristmasGiftContent = {
  eyebrow: string;
  heading: string;
  description: string;
  assurance: string;
  deadline: string;
  floorPlan: ChristmasFloorPlanContent;
};

export function ChristmasGift({ content, children }: { content: ChristmasGiftContent; children: ReactNode }) {
  return (
    <section className={styles.gift} aria-labelledby="christmas-gift-title">
      <header className={styles.heading}>
        <p className={styles.eyebrow}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 10h16v4H4zM6 14v7h12v-7M12 10v11M12 10c-4 0-5.5-1.6-5.5-3.1a2.1 2.1 0 0 1 4.1-.6L12 10Zm0 0c4 0 5.5-1.6 5.5-3.1a2.1 2.1 0 0 0-4.1-.6L12 10Z" />
          </svg>
          {content.eyebrow}
        </p>
        <h2 id="christmas-gift-title" className="font-serif">{content.heading}</h2>
      </header>
      <div className={styles.giftContent}>
        <div className={styles.intro}>
          <p className={styles.description}>{content.description}</p>
          <p className={styles.assurance}>{content.assurance}</p>
        </div>
        <ChristmasFloorPlan content={content.floorPlan} />
        <div className={styles.application}>
          {children}
          <p className={styles.deadline}>{content.deadline}</p>
        </div>
      </div>
    </section>
  );
}
