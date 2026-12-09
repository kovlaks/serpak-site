import type { ReactNode } from "react";
import styles from "./rental-portal.module.css";

const icons = {
  settlement: "M3 7h18v13H3z M7 7V4h10v3 M3 11h18 M10 14h4",
  payments: "M3 6h18v15H3z M7 3v6 M17 3v6 M3 11h18 M7 15h3 M14 15h3 M7 18h3",
  documents: "M3 6h7l2 2h9v12H3z M3 11h18",
  details: "m3 11 9-7 9 7 M5 10v10h14V10 M10 20v-6h4v6",
  contacts: "M5 20v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
  repairs: "m13 7 4 4 4-4a6 6 0 0 1-7 8l-5 5a2.1 2.1 0 0 1-3-3l5-5a6 6 0 0 1 6-9z",
  renewal: "M20 10a8 8 0 1 0-2 8 M20 4v6h-6",
  report: "M6 3h8l4 4v14H6z M14 3v5h4 M9 12h6 M9 16h6",
  photos: "M3 5h18v14H3z M3 16l5-5 5 5 3-3 5 5 M16 9h.01",
  services: "M4 13v-1a8 8 0 0 1 16 0v1 M4 13h3v5H4z M17 13h3v5h-3z M20 18a3 3 0 0 1-3 3h-5",
  statistics: "M4 4v16h16 M8 16v-3 M12 16V9 M16 16V6",
  viewings: "M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  updates: "M4 4h16v13H9l-5 4z M8 8h8 M8 12h6",
};

export default function PortalSection({ id, title, icon, summary, nested, highlighted, name, open, headingLevel, children }: {
  id: string;
  title: string;
  icon: keyof typeof icons;
  summary?: ReactNode;
  nested?: boolean;
  highlighted?: boolean;
  name?: string;
  open?: boolean;
  headingLevel?: 2 | 3 | 4 | 5;
  children: ReactNode;
}) {
  const Heading = `h${headingLevel ?? (nested ? 4 : 3)}` as const;
  return (
    <details id={id} className={styles.section} data-portal-section data-highlighted={highlighted || undefined}
      name={name} open={open}>
      <summary className={styles.sectionToggle}>
        <Heading className={styles.sectionHeading}>
          <svg className={styles.sectionIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
            strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[icon]} /></svg>
          <span data-portal-title>{title}</span>
          {summary && <span className={styles.sectionSummary}>{summary}</span>}
          <svg className={styles.chevron} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
        </Heading>
      </summary>
      <div className={styles.sectionContent}>{children}</div>
    </details>
  );
}
