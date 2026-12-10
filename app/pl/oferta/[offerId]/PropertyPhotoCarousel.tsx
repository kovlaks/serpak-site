"use client";

import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";
import type { GalleryPhoto } from "../../../../lib/sanity-property-gallery";
import styles from "./property-photo-carousel.module.css";

type Props = {
  photos: GalleryPhoto[];
  sizes: string;
  lazy?: boolean;
  labels?: {
    previous: string;
    next: string;
    thumbnails: string;
    show: string[];
  };
  overlays?: readonly ReactNode[];
};

export default function PropertyPhotoCarousel({ photos, sizes, lazy, labels, overlays }: Props) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const strip = useRef<HTMLUListElement>(null);
  const selectedThumbnail = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const count = photos.length;
  const activeIndex = selectedIndex < count ? selectedIndex : 0;
  const activePhoto = photos[activeIndex];
  const hasNavigation = count > 1;

  useEffect(() => {
    if (!strip.current || !selectedThumbnail.current) return;
    const { left, right } = strip.current.getBoundingClientRect();
    const thumbnail = selectedThumbnail.current.getBoundingClientRect();
    const inset = 6;

    if (thumbnail.left < left + inset) {
      strip.current.scrollLeft += thumbnail.left - left - inset;
    } else if (thumbnail.right > right - inset) {
      strip.current.scrollLeft += thumbnail.right - right + inset;
    }
  }, [activeIndex, count]);

  if (!activePhoto) return null;

  function move(direction: number) {
    setSelectedIndex((current) => ((current < count ? current : 0) + direction + count) % count);
  }

  function startSwipe(event: TouchEvent<HTMLImageElement>) {
    const touch = event.touches[0];
    touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
  }

  function endSwipe(event: TouchEvent<HTMLImageElement>) {
    const start = touchStart.current;
    const touch = event.changedTouches[0];
    touchStart.current = null;
    if (!start || !touch || event.touches.length) return;

    const x = touch.clientX - start.x;
    const y = touch.clientY - start.y;
    if (Math.abs(x) >= 45 && Math.abs(x) > Math.abs(y)) move(x < 0 ? 1 : -1);
  }

  return (
    <div className={styles.carousel}>
      <div className={styles.stage}>
        <img
          className={styles.activePhoto}
          src={hasNavigation && activePhoto.srcSet ? undefined : activePhoto.url}
          srcSet={activePhoto.srcSet}
          sizes={activePhoto.srcSet ? sizes : undefined}
          alt={activePhoto.alt}
          loading={lazy ? "lazy" : undefined}
          referrerPolicy="no-referrer"
          onTouchStart={hasNavigation ? startSwipe : undefined}
          onTouchEnd={hasNavigation ? endSwipe : undefined}
          onTouchCancel={() => { touchStart.current = null; }}
        />
        {overlays?.[activeIndex]}
        {hasNavigation && (
          <>
            <button type="button" className={`${styles.arrow} ${styles.previous}`} aria-label={labels?.previous ?? "Poprzednie zdjęcie"} onClick={() => move(-1)} />
            <button type="button" className={`${styles.arrow} ${styles.next}`} aria-label={labels?.next ?? "Następne zdjęcie"} onClick={() => move(1)} />
            <span className={styles.counter} role="status">{activeIndex + 1} / {count}</span>
          </>
        )}
      </div>
      {hasNavigation && (
        <ul className={styles.thumbnails} ref={strip} aria-label={labels?.thumbnails ?? "Miniatury zdjęć"} role="list">
          {photos.map((photo, index) => (
            <li key={`${photo.url}-${index}`}>
              <button
                type="button"
                className={styles.thumbnail}
                ref={index === activeIndex ? selectedThumbnail : undefined}
                aria-current={index === activeIndex ? "true" : undefined}
                aria-label={labels?.show[index] ?? `Pokaż zdjęcie ${index + 1} z ${count} — ${photo.alt}`}
                onClick={() => setSelectedIndex(index)}
              >
                <img src={photo.thumbnailUrl ?? photo.url} alt="" loading="lazy" referrerPolicy="no-referrer" />
                {overlays?.[index]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
