"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import { ServiceInquiryProvider } from "./RentalForms";
import styles from "./rental-portal.module.css";

const tabs = [
  { id: "rental", label: "Najem", icon: "M14 4a5 5 0 1 1-1 8L5 20H2v-3l3-3h3v-3l2-2a5 5 0 0 1 4-5Z M16 7h.01" },
  { id: "agency", label: "Agencja", icon: "M3 7h18v13H3z M7 7V4h10v3 M3 11h18 M10 14h4" },
  { id: "property", label: "Nieruchomość", icon: "m3 11 9-7 9 7 M5 10v10h14V10 M10 20v-6h4v6" },
] as const;
type TabId = typeof tabs[number]["id"];

export default function OwnerPortalTabs({ formId, ...panels }: { formId: string } & Record<TabId, ReactNode>) {
  const [active, setActive] = useState<TabId>("rental");

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % tabs.length; break;
      case "ArrowLeft": next = (index + tabs.length - 1) % tabs.length; break;
      case "Home": next = 0; break;
      case "End": next = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setActive(tabs[next].id);
    document.getElementById(`owner-tab-${tabs[next].id}`)?.focus();
  }

  return (
    <ServiceInquiryProvider formId={formId} showInquiry={() => setActive("agency")}>
      <div className={styles.tabs} role="tablist" aria-label="Strefa właściciela">
        {tabs.map(({ id, label, icon }, index) => (
          <button key={id} type="button" role="tab" id={`owner-tab-${id}`} aria-controls={`owner-panel-${id}`}
            aria-selected={active === id} tabIndex={active === id ? 0 : -1}
            onClick={() => setActive(id)} onKeyDown={(event) => navigate(event, index)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
              strokeLinejoin="round" aria-hidden="true"><path d={icon} /></svg>
            <span>{label}</span>
          </button>
        ))}
      </div>
      {/* Keep drafts, open accordions and pending actions mounted across tab changes. */}
      {tabs.map(({ id }) => (
        <div key={id} className={styles.portal} role="tabpanel" id={`owner-panel-${id}`}
          aria-labelledby={`owner-tab-${id}`} hidden={active !== id}>
          {panels[id]}
        </div>
      ))}
    </ServiceInquiryProvider>
  );
}
