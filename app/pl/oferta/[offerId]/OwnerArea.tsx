import { cookies } from "next/headers";
import {
  getOwnerAccessConfig,
  getOwnerDriveFolderUrl,
  hasOwnerSession,
  ownerSessionCookie,
} from "../../../../lib/owner-access";
import { loadOwnerReport } from "../../../../lib/owner-reports";
import OwnerPinForm from "./OwnerPinForm";
import OwnerReport from "./OwnerReport";
import { signInOwner, signOutOwner } from "./owner-actions";
import styles from "./owner-area.module.css";

export default async function OwnerArea({ offerId }: { offerId: string }) {
  const token = cookies().get(ownerSessionCookie)?.value;
  const report = hasOwnerSession(offerId, token) ? await loadOwnerReport(offerId, token) : null;
  const isSignedIn = report !== null && report.kind !== "unauthenticated";
  const isConfigured = Boolean(getOwnerAccessConfig(offerId));

  return (
    <section id="strefa-wlasciciela" aria-labelledby="owner-title" className={styles.ownerArea}>
      <div className={styles.access}>
        <div>
          <h2 id="owner-title">Strefa właściciela</h2>
          {!isSignedIn && (
            <p>
              {isConfigured
                ? "Wpisz kod PIN, aby otworzyć raport dla tej nieruchomości."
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
      {isSignedIn && (
        <OwnerReport
          data={report.kind === "unavailable" ? null : report.data}
          isDemo={report.kind === "demo"}
          driveFolderUrl={getOwnerDriveFolderUrl(offerId)}
        />
      )}
    </section>
  );
}
