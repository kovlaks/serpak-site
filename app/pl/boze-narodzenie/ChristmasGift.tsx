import type { ReactNode } from "react";
import styles from "./christmas-gift.module.css";

type ChristmasGiftContent = {
  eyebrow: string;
  heading: string;
  description: string;
  assurance: string;
  deadline: string;
};

export function ChristmasGift({ content, children }: { content: ChristmasGiftContent; children: ReactNode }) {
  return (
    <section className={styles.gift} aria-labelledby="christmas-gift-title">
      <div className={styles.intro}>
        <div>
          <p className={styles.eyebrow}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 10h16v4H4zM6 14v7h12v-7M12 10v11M12 10c-4 0-5.5-1.6-5.5-3.1a2.1 2.1 0 0 1 4.1-.6L12 10Zm0 0c4 0 5.5-1.6 5.5-3.1a2.1 2.1 0 0 0-4.1-.6L12 10Z" />
            </svg>
            {content.eyebrow}
          </p>
          <h2 id="christmas-gift-title" className="font-serif">{content.heading}</h2>
          <p className={styles.description}>{content.description}</p>
          <p className={styles.assurance}>{content.assurance}</p>
          <p className={styles.deadline}>{content.deadline}</p>
        </div>
        <svg className={styles.floorPlan} viewBox="0 0 244 166" fill="none" stroke="currentColor" aria-hidden="true">
          <g opacity=".45">
            <path d="M26 14h192M26 9v10m192-10v10M11 28v110m-5-110h10m-10 110h10" />
            <path d="M47 45h28v12H47zm0 12h28v21H47zm123-13h24v36h-24zm-8 43h40m-106 28h20v12H96zm90 1h16v11h-16z" />
            <path d="M115 96v-20a20 20 0 0 1 20 20m20-22h-19a19 19 0 0 0 19 19m2 32v-17a17 17 0 0 1 17 17" />
          </g>
          <path d="M26 28h192v110h-44m-18 0H26V28m65 0v67m-65 0h89m20 0h20v-2m0-19V28m0 67v30h2m17 0h44" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M42 138h31m105-110h24M26 46v30m192 19v17" strokeWidth="4" />
          <path d="M41 154h47m-47-4v8m47-8v8m109-4h21m-10.5-4v8" opacity=".45" />
        </svg>
      </div>
      <div className={styles.application}>{children}</div>
    </section>
  );
}
