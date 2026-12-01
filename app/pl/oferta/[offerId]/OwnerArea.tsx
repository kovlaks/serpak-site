import { cookies } from "next/headers";
import {
  getOwnerAccessConfig,
  getOwnerDriveFolderUrl,
  hasOwnerSession,
  ownerSessionCookie,
} from "../../../../lib/owner-access";
import OwnerPinForm from "./OwnerPinForm";
import { signInOwner, signOutOwner } from "./owner-actions";
import styles from "./owner-area.module.css";

const demoReport = {
  statistics: [
    { label: "Wyświetlenia ogłoszenia", value: 128 },
    { label: "Zapytania", value: 9 },
    { label: "Umówione prezentacje", value: 3 },
    { label: "Odbyte prezentacje", value: 2 },
  ],
  viewings: [
    {
      date: "2026-10-12",
      label: "12 października 2026",
      status: "Odbyta",
      feedback: "Osoba oglądająca poprosiła o więcej informacji o warunkach najmu.",
    },
    {
      date: "2026-10-14",
      label: "14 października 2026",
      status: "Odbyta",
      feedback: "Osoba oglądająca potrzebowała czasu na podjęcie decyzji.",
    },
    {
      date: "2026-10-16",
      label: "16 października 2026",
      status: "Zaplanowana",
      feedback: "Opinia po prezentacji.",
    },
  ],
  stages: [
    { label: "Przygotowanie", state: "done", status: "Zakończone" },
    { label: "Publikacja", state: "done", status: "Zakończona" },
    { label: "Marketing", state: "done", status: "Zakończony" },
    { label: "Prezentacje", state: "current", status: "W toku" },
    { label: "Wybór najemcy", state: "pending", status: "Przed rozpoczęciem" },
    { label: "Podpisanie umowy", state: "pending", status: "Przed rozpoczęciem" },
    { label: "Przekazanie nieruchomości", state: "pending", status: "Przed rozpoczęciem" },
  ],
};

function OwnerReport({ driveFolderUrl }: { driveFolderUrl: string | undefined }) {
  return (
    <div className={styles.report}>
      <header className={styles.reportHeader}>
        <h3>Raport demonstracyjny</h3>
        <p>
          Wszystkie liczby, daty, opinie i statusy w raporcie są fikcyjnymi danymi
          demonstracyjnymi.
        </p>
      </header>

      <section aria-labelledby="owner-demo-statistics">
        <h4 id="owner-demo-statistics">Statystyki</h4>
        <dl className={styles.statistics}>
          {demoReport.statistics.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className={styles.reportColumns}>
        <section aria-labelledby="owner-demo-viewings">
          <h4 id="owner-demo-viewings">Prezentacje</h4>
          <ul className={styles.viewings} role="list">
            {demoReport.viewings.map(({ date, label, status, feedback }) => (
              <li key={date}>
                <div className={styles.viewingHeader}>
                  <time dateTime={date}>{label}</time>
                  <span className={styles.status}>{status}</span>
                </div>
                <p>{feedback}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="owner-demo-progress">
          <h4 id="owner-demo-progress">Postęp wynajmu</h4>
          <ol className={styles.stages} role="list">
            {demoReport.stages.map(({ label, state, status }) => (
              <li key={label} data-state={state} aria-current={state === "current" ? "step" : undefined}>
                <span>{label}</span>
                <span className={styles.status}>{status}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section aria-labelledby="owner-documents">
        <h4 id="owner-documents">Dokumenty</h4>
        {driveFolderUrl ? (
          <>
            <p className={styles.documentNotice}>
              Google Drive osobno sprawdzi, czy adres e-mail Twojego konta Google ma dostęp do folderu.
            </p>
            <a className={`${styles.button} ${styles.documentLink}`} href={driveFolderUrl} target="_blank" rel="noopener noreferrer">
              Otwórz dokumenty w Google Drive
            </a>
          </>
        ) : (
          <p className={styles.documentNotice}>Dokumenty nie zostały jeszcze udostępnione.</p>
        )}
      </section>
    </div>
  );
}

export default function OwnerArea({ offerId }: { offerId: string }) {
  const isSignedIn = hasOwnerSession(offerId, cookies().get(ownerSessionCookie)?.value);
  const isConfigured = Boolean(getOwnerAccessConfig(offerId));

  return (
    <section id="strefa-wlasciciela" aria-labelledby="owner-title" className={styles.ownerArea}>
      <div className={styles.access}>
        <div>
          <h2 id="owner-title">Strefa właściciela</h2>
          {!isSignedIn && (
            <p>
              {isConfigured
                ? "Wpisz kod PIN, aby otworzyć raport demonstracyjny dla tej nieruchomości."
                : "Raport właściciela jest obecnie niedostępny."}
            </p>
          )}
        </div>
        {isSignedIn ? (
          <form action={signOutOwner.bind(null, offerId)}>
            <button type="submit" className={styles.button}>Wyloguj się</button>
          </form>
        ) : isConfigured && (
          <OwnerPinForm signIn={signInOwner.bind(null, offerId)} />
        )}
      </div>
      {isSignedIn && <OwnerReport driveFolderUrl={getOwnerDriveFolderUrl(offerId)} />}
    </section>
  );
}
