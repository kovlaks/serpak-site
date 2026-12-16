import { getOwnerDriveFolderUrl } from "../../../../lib/owner-access";
import { getOwnerDocumentLinks } from "../../../../lib/owner-document-links";
import type { OwnerReportResult } from "../../../../lib/owner-reports";
import type { RentalAccess } from "../../../../lib/rental-access";
import { getPropertyGallery, pilotGalleryProperty } from "../../../../lib/sanity-property-gallery";
import AgencySettlements from "./AgencySettlements";
import OwnerReport from "./OwnerReport";
import PortalSection from "./PortalSection";
import PropertyPhotoCarousel from "./PropertyPhotoCarousel";
import RentalPortal, { AgencyDocuments } from "./RentalPortal";
import styles from "./property-access.module.css";
import portalStyles from "./rental-portal.module.css";

export default async function OwnerArea({ offerId, report, rental }: {
  offerId: string;
  report: Exclude<OwnerReportResult, { kind: "unauthenticated" }>;
  rental: RentalAccess;
}) {
  const isPilot = offerId === pilotGalleryProperty;
  const showPhotos = !isPilot || (rental.kind === "ready" && rental.tenancy.showOwnerPhotos === true);
  const ownerPhotos = showPhotos ? await getPropertyGallery(offerId, "ownerPhotos") : [];
  const ownerFolder = getOwnerDriveFolderUrl(offerId);
  const files = getOwnerDocumentLinks(offerId, ownerFolder);
  const photoArchive = files.find(({ area }) => area === "property");
  const agency = (
    <>
      <AgencySettlements offerId={offerId} />
      <AgencyDocuments folder={ownerFolder} files={files.filter(({ area }) => area === "agency")} />
    </>
  );
  const ownerReport = <OwnerReport data={report.kind === "unavailable" ? null : report.data} isDemo={report.kind === "demo"} />;
  const photos = (
    <PortalSection id="owner-photos" icon="photos" title="Zdjęcia dla właściciela">
      {photoArchive && (
        <a className={portalStyles.actionButton} href={photoArchive.href} target="_blank" rel="noopener noreferrer">{photoArchive.label}</a>
      )}
      {ownerPhotos.length > 0 && <PropertyPhotoCarousel photos={ownerPhotos} sizes="(min-width: 80rem) 68rem, 84vw" lazy />}
      {!photoArchive && !ownerPhotos.length && <p>Zdjęcia nie zostały jeszcze udostępnione.</p>}
    </PortalSection>
  );

  return (
    <section id="strefa-wlasciciela-panel" aria-labelledby="owner-dashboard-title" className={styles.dashboard} tabIndex={-1}>
      <h2 id="owner-dashboard-title">Strefa właściciela</h2>
      <RentalPortal offerId={offerId} role="owner" tenancy={rental.kind === "ready" ? rental.tenancy : undefined}
        agency={agency} report={ownerReport} photos={photos} />
    </section>
  );
}
