"use client";

import Image from "next/image";
import { useId, useRef } from "react";
import styles from "./christmas-gift.module.css";

export type ChristmasFloorPlanContent = {
  caption: string;
  enlarge: string;
  openOriginal: string;
  close: string;
  alt: string;
};

const floorPlan = {
  src: "/boze-narodzenie/przykladowy-plan-2d-mieszkania.png",
  width: 1280,
  height: 1920,
};

export function ChristmasFloorPlan({ content }: { content: ChristmasFloorPlanContent }) {
  const dialogId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <div className={styles.floorPlan}>
      <figure>
        <div className={styles.planPaper}>
          <Image {...floorPlan} alt={content.alt} unoptimized />
        </div>
        <figcaption className={styles.caption}>{content.caption}</figcaption>
      </figure>
      <button
        type="button"
        className={styles.enlarge}
        ref={trigger}
        aria-haspopup="dialog"
        aria-controls={dialogId}
        onClick={() => dialog.current?.showModal()}
      >
        {content.enlarge}
      </button>
      <dialog
        className={styles.viewer}
        id={dialogId}
        ref={dialog}
        aria-labelledby={`${dialogId}-title`}
        onClose={() => trigger.current?.focus()}
      >
        <header className={styles.viewerHeader}>
          <p id={`${dialogId}-title`}>{content.caption}</p>
          <button type="button" className={styles.viewerClose} onClick={() => dialog.current?.close()}>
            {content.close}
          </button>
          <a className={styles.originalImage} href={floorPlan.src} target="_blank" rel="noopener">
            {content.openOriginal}
          </a>
        </header>
        <Image {...floorPlan} alt={content.alt} unoptimized />
      </dialog>
    </div>
  );
}
