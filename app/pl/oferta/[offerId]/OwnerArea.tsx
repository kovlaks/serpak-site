import { cookies } from "next/headers";
import {
  getOwnerAccessConfig,
  getOwnerDriveFolderUrl,
  ownerSessionCookie,
} from "../../../../lib/owner-access";
import { loadOwnerReport } from "../../../../lib/owner-reports";
import { canonicalOfferIdFromRoute } from "../../../../lib/property-catalog-schema";
import { getPropertyGallery } from "../../../../lib/sanity-property-gallery";
import OwnerPinForm from "./OwnerPinForm";
import OwnerReport from "./OwnerReport";
import { signInOwner, signOutOwner } from "./owner-actions";
import styles from "./owner-area.module.css";

export default async function OwnerArea({ offerId }: { offerId: string }) {
  const token = cookies().get(ownerSessionCookie)?.value;
  const report = await loadOwnerReport(offerId, token);
  const isSignedIn = report.kind !== "unauthenticated";
  const isConfigured = Boolean(getOwnerAccessConfig(offerId));
  const ownerPhotos = isSignedIn
    ? await getPropertyGallery(canonicalOfferIdFromRoute(offerId) ?? "", "ownerPhotos")
    : [];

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
      {ownerPhotos.length > 0 && (
        <section className={styles.report} aria-labelledby="owner-photos-title">
          <div className={styles.reportHeader}>
            <h3 id="owner-photos-title">Zdjęcia dla właściciela</h3>
          </div>
          <ul className={styles.ownerPhotos}>
            {ownerPhotos.map((photo, index) => (
              <li key={`${photo.url}-${index}`}>
                <img
                  src={photo.url}
                  srcSet={photo.srcSet}
                  sizes="(min-width: 80rem) 22rem, (min-width: 60rem) 29vw, (min-width: 40rem) 44vw, 84vw"
                  alt={photo.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </li>
            ))}
          </ul>
        </section>
      )}
    </section>
  );
}
