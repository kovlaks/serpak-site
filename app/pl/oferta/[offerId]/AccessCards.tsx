"use client";

import { useState, type ReactNode } from "react";
import OwnerPinForm, { type SignInAction } from "./OwnerPinForm";
import styles from "./property-access.module.css";

type Role = "owner" | "tenant";

export type AccessCardState =
  | { kind: "unavailable" }
  | { kind: "signedOut"; signIn: SignInAction }
  | { kind: "signedIn"; signOut: () => Promise<void> };

const roles = {
  owner: { id: "strefa-wlasciciela", title: "Strefa właściciela" },
  tenant: { id: "strefa-najemcy", title: "Strefa najemcy" },
};

function RoleIcon({ role }: { role: Role }) {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {role === "owner" ? (
        <path d="M15.5 3a5.5 5.5 0 0 0-5.1 7.6L3 18v3h3l2-2v-2h2l3.4-3.4A5.5 5.5 0 1 0 15.5 3Zm1.5 5h.01" />
      ) : (
        <>
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
        </>
      )}
    </svg>
  );
}

function AccessCard({ role, state, expanded, onToggle }: {
  role: Role;
  state: AccessCardState;
  expanded: boolean;
  onToggle: () => void;
}) {
  const { id, title } = roles[role];
  const titleId = `${role}-access-title`;
  const entryId = `${role}-pin-entry`;
  const label = <><RoleIcon role={role} />{title}</>;

  return (
    <section id={id} className={`${styles.card} ${styles.roleCard}`}
      aria-labelledby={titleId} data-login={state.kind === "signedOut" ? "true" : undefined}>
      <h2 id={titleId}>
        {state.kind === "signedOut" ? (
          <>
            <span className={styles.desktopTitle}>{label}</span>
            <button type="button" className={styles.mobileToggle} aria-expanded={expanded}
              aria-controls={entryId} onClick={onToggle}>
              {label}
              <span className={styles.chevron} aria-hidden="true" />
            </button>
          </>
        ) : <span className={styles.title}>{label}</span>}
      </h2>
      {state.kind === "signedOut" && (
        <div id={entryId} className={styles.pinEntry} data-expanded={expanded}>
          <OwnerPinForm role={role} signIn={state.signIn} />
        </div>
      )}
      {state.kind === "unavailable" && (
        <p className={styles.notice}>Raport właściciela jest obecnie niedostępny.</p>
      )}
      {state.kind === "signedIn" && (
        <div className={styles.sessionControls}>
          <a className={styles.dashboardLink} href={`#${id}-panel`}>Otwórz strefę</a>
          <form action={state.signOut}>
            <button className={styles.signOut} type="submit">Wyloguj się</button>
          </form>
        </div>
      )}
    </section>
  );
}

export default function AccessCards({ status, owner, tenant }: {
  status: ReactNode;
  owner: AccessCardState;
  tenant: Exclude<AccessCardState, { kind: "unavailable" }> | null;
}) {
  const [expandedRole, setExpandedRole] = useState<Role | null>(null);
  const expandedState = expandedRole === "owner" ? owner : tenant;
  if (expandedRole && expandedState?.kind !== "signedOut") setExpandedRole(null);

  return (
    <div className={styles.cards}>
      {status}
      <AccessCard role="owner" state={owner} expanded={expandedRole === "owner"}
        onToggle={() => setExpandedRole(expandedRole === "owner" ? null : "owner")} />
      {tenant && (
        <AccessCard role="tenant" state={tenant} expanded={expandedRole === "tenant"}
          onToggle={() => setExpandedRole(expandedRole === "tenant" ? null : "tenant")} />
      )}
    </div>
  );
}
