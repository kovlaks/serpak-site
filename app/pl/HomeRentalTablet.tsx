"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import styles from "./home-rental-zone.module.css";

export function HomeRentalTablet({ children }: { children: ReactNode }) {
  const previewRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  function moveIndicator(event: PointerEvent<HTMLDivElement>) {
    const preview = previewRef.current;
    const indicator = indicatorRef.current;
    if (event.pointerType !== "mouse" || !preview || !indicator) return;

    indicator.style.translate = `${event.clientX}px ${event.clientY}px`;
    indicator.hidden = false;
    preview.dataset.mouseHover = "";
  }

  function hideIndicator() {
    if (indicatorRef.current) indicatorRef.current.hidden = true;
  }

  function endHover() {
    hideIndicator();
    previewRef.current?.removeAttribute("data-mouse-hover");
  }

  return (
    <div ref={previewRef} className={styles.tabletPreview} onPointerLeave={endHover} onPointerCancel={endHover}>
      <div
        className={styles.tabletFrame}
        onPointerEnter={moveIndicator}
        onPointerMove={moveIndicator}
        onPointerLeave={hideIndicator}
      >
        {children}
      </div>
      <span ref={indicatorRef} className={styles.tabletIndicator} aria-hidden="true" hidden />
    </div>
  );
}
