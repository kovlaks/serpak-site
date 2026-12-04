import { cookies } from "next/headers";
import {
  getOwnerAccessConfig,
  getOwnerDriveFolderUrl,
  ownerSessionCookie,
} from "../../../../lib/owner-access";
import { loadOwnerReport } from "../../../../lib/owner-reports";
import { getRentalAccess } from "../../../../lib/rental-access";
import { getPropertyGallery, pilotGalleryProperty } from "../../../../lib/sanity-property-gallery";
import AgencySettlements from "./AgencySettlements";
import OwnerPinForm from "./OwnerPinForm";
import OwnerReport from "./OwnerReport";
import PropertyPhotoCarousel from "./PropertyPhotoCarousel";
import RentalPortal from "./RentalPortal";
import { signInOwner, signOutOwner } from "./owner-actions";
import styles from "./owner-area.module.css";

export default async function OwnerArea({ offerId }: { offerId: string }) {
  const token = (await cookies()).get(ownerSessionCookie)?.value;
  const [report, rental] = await Promise.all([
    loadOwnerReport(offerId, token),
    getRentalAccess(offerId, "owner"),
  ]);
  const isSignedIn = report.kind !== "unauthenticated";
  const isConfigured = Boolean(getOwnerAccessConfig(offerId));
  const isPilot = offerId === pilotGalleryProperty;
  const showPhotos = !isPilot || (rental.kind === "ready" && rental.tenancy.showOwnerPhotos === true);
  const ownerPhotos = isSignedIn && showPhotos ? await getPropertyGallery(offerId, "ownerPhotos") : [];

  return (
    <section id="strefa-wlasciciela" aria-labelledby="owner-title" className={styles.ownerArea}>
      <div className={styles.access}>
        <div>
          <h2 id="owner-title">Strefa właściciela</h2>
          {!isSignedIn && (
            <p>
              {isConfigured
                ? rental.kind === "signedOut"
                  ? "Wpisz kod PIN, aby otworzyć Strefę najmu i raport dla tej nieruchomości."
                  : "Wpisz kod PIN, aby otworzyć raport dla tej nieruchomości."
                : "Raport właściciela jest obecnie niedostępny."}
            </p>
          )}
        </div>
        {isSignedIn ? (
          <form action={signOutOwner.bind(null, offerId)}>
            <button type="submit" className={styles.button}>Wyloguj się</button>
          </form>
        ) : isConfigured && (
          <OwnerPinForm signIn={signInOwner.bind(null, offerId)}
            submitLabel={rental.kind === "signedOut" ? "Otwórz strefę" : undefined} />
        )}
      </div>
      {rental.kind === "ready" && <RentalPortal offerId={offerId} role="owner" tenancy={rental.tenancy} />}
      {isSignedIn && <AgencySettlements offerId={offerId} />}
      {isSignedIn && (
        <OwnerReport
          data={report.kind === "unavailable" ? null : report.data}
          isDemo={report.kind === "demo"}
          driveFolderUrl={rental.kind === "ready" ? undefined : getOwnerDriveFolderUrl(offerId)}
          includeDocuments={rental.kind !== "ready"}
        />
      )}
      {isSignedIn && (isPilot || ownerPhotos.length > 0) && (
        <section className={styles.report} aria-labelledby="owner-photos-title">
          <div className={styles.reportHeader}>
            <h3 id="owner-photos-title">Zdjęcia dla właściciela</h3>
          </div>
          {ownerPhotos.length > 0
            ? <PropertyPhotoCarousel photos={ownerPhotos} sizes="(min-width: 80rem) 68rem, 84vw" lazy />
            : <p>Zdjęcia nie zostały jeszcze udostępnione.</p>}
        </section>
      )}
    </section>
  );
}
