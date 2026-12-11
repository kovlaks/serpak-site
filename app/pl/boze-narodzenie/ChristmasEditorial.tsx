import type { ReactNode } from "react";
import styles from "./christmas-editorial.module.css";

type ChristmasEditorialContent = {
  seriesTitle: string;
  heading: string;
  paragraphs: readonly string[];
  church: {
    name: string;
    building: string;
    address: string;
    meetingTime: string;
    phone: string;
    phoneHref: string;
    linkLabel: string;
    linkHref: string;
  };
};

export function ChristmasEditorial({
  content,
  children,
}: {
  content: ChristmasEditorialContent;
  children?: ReactNode;
}) {
  const { seriesTitle, heading, paragraphs, church } = content;

  return (
    <div className={styles.editorial}>
      <header className={styles.hero}>
        <svg className={styles.star} viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="40" cy="40" r="32" fill="none" stroke="currentColor" opacity=".4" />
          <path
            d="M22 22l36 36m0-36L22 58"
            fill="none"
            stroke="currentColor"
            opacity=".5"
          />
          <path
            d="M40 1c0 27-9 36-36 39 27 3 36 12 36 39 0-27 9-36 36-39C49 37 40 28 40 1Z"
            fill="none"
            stroke="currentColor"
          />
          <path d="M40 31l9 9-9 9-9-9z" fill="currentColor" />
        </svg>
        <p className={styles.seriesTitle}>{seriesTitle}</p>
        <h1 id="christmas-title" className="font-serif">{heading}</h1>
      </header>

      <div className={styles.readingColumn}>
        <article className={styles.article} aria-labelledby="christmas-title">
          {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </article>

        <section className={styles.church} aria-labelledby="christmas-church">
          <h2 id="christmas-church" className="font-serif">{church.name}</h2>
          <ul className={styles.contactDetails}>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z" />
                <circle cx="12" cy="10" r="2" />
              </svg>
              <div>{church.building}<br />{church.address}</div>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="8" />
                <path d="M12 7v5l3 2" />
              </svg>
              <span>{church.meetingTime}</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m8 4 3 4-2 2c1 2 3 4 5 5l2-2 4 3v2a2 2 0 0 1-2 2C11 20 4 13 4 6a2 2 0 0 1 2-2Z" />
              </svg>
              <a href={church.phoneHref}>{church.phone}</a>
            </li>
          </ul>
          <a className={styles.churchLink} href={church.linkHref}>{church.linkLabel}</a>
        </section>
        {children}
      </div>
    </div>
  );
}
