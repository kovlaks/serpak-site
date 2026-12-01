"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./walkthrough.module.css";

export default function PropertyWalkthrough({ youtubeVideoId }: { youtubeVideoId: string }) {
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const playerRef = useRef<HTMLIFrameElement>(null);
  const noticeId = useId();

  useEffect(() => {
    if (isPlayerOpen) playerRef.current?.focus({ preventScroll: true });
  }, [isPlayerOpen]);

  return (
    <figure className={styles.walkthrough}>
      <div className={styles.screen}>
        {isPlayerOpen ? (
          <iframe
            ref={playerRef}
            className={styles.player}
            src={`https://www.youtube-nocookie.com/embed/${youtubeVideoId}?autoplay=1&hl=pl&playsinline=1`}
            title="Spacer wideo po nieruchomości w YouTube"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className={styles.preview}>
            <button
              type="button"
              className={styles.playButton}
              aria-describedby={noticeId}
              onClick={() => setIsPlayerOpen(true)}
            >
              <span className={styles.playIcon} aria-hidden="true" />
              Odtwórz spacer wideo
            </button>
            <p id={noticeId} className={styles.notice}>
              Odtwarzacz wczyta treści z YouTube.
            </p>
          </div>
        )}
      </div>
      <figcaption className={styles.caption}>
        <a href={`https://www.youtube.com/watch?v=${youtubeVideoId}`}>
          Otwórz wideo w YouTube
        </a>
      </figcaption>
    </figure>
  );
}
