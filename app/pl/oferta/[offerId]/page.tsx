import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getActiveProperty } from "../../../../lib/property-catalog";
import { getPropertyPublicPricing } from "../../../../lib/property-public-pricing";
import { getPropertyRentalDates, getTenantAcquisition } from "../../../../lib/property-rental-milestones";
import { getPropertyGallery, pilotGalleryProperty } from "../../../../lib/sanity-property-gallery";
import PropertyClientAccess from "./PropertyClientAccess";
import PropertyPhotoCarousel from "./PropertyPhotoCarousel";
import PropertyWalkthrough from "./PropertyWalkthrough";
import PropertyInquiryForm from "./PropertyInquiryForm";
import accessStyles from "./property-access.module.css";
import styles from "./property.module.css";

type PageProps = { params: Promise<{ offerId: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { offerId } = await params;
  const property = await getActiveProperty(offerId);
  if (!property) notFound();

  const { streetAddress, city } = property.location;
  const title = `${streetAddress}, ${city} | SERPAKOWSKI`;
  const details = property.media.youtubeVideoId ? "Spacer wideo i kontakt z agencją." : "Kontakt z agencją.";
  const description = `Oferta ${property.offerNumber}. ${streetAddress}, ${city}. ${details}`;
  const path = `/pl/oferta/${offerId}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      locale: "pl_PL",
      siteName: "SERPAKOWSKI Nieruchomości",
    },
    robots: { index: false, follow: false },
  };
}

const pending = "Dane w przygotowaniu.";
const refinedOfferNumber = "01U-1126";

const availabilityLabels = {
  available: "Dostępne",
  reserved: "Zarezerwowane",
  signed: "Umowa podpisana",
  rented: "Wynajęte",
} as const;

function formatCalendarDate(value: string) {
  return value.split("-").reverse().join(".");
}

function formatZloty(value: number) {
  return `${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")}\u00a0zł`;
}

function cleanCompletedOfferDescription(description?: string) {
  return description
    ?.replace(/^PRZYKŁAD ZREALIZOWANEJ OFERTY\.?(?=\s|$)\s*/, "")
    .replace(/\s*Prezentowane kwoty i warunki dotyczą zakończonej oferty, a nie aktualnej dostępności mieszkania\./g, "")
    .trim();
}

export default async function PropertyPage({ params }: PageProps) {
  const { offerId } = await params;
  const property = await getActiveProperty(offerId);
  if (!property) notFound();

  const { offerNumber, location, media, rent, features, description, availabilityStatus } = property;
  const refinedOffer = offerNumber === refinedOfferNumber;
  const publicDescription = refinedOffer ? cleanCompletedOfferDescription(description) : description;
  const [intro, ...remainingDescription] = (publicDescription ?? pending).split(/\r?\n(?:[^\S\r\n]*\r?\n)+/);
  const pricing = getPropertyPublicPricing(offerNumber, rent);
  const tenantAcquisition = availabilityStatus === "rented"
    ? getTenantAcquisition(getPropertyRentalDates(offerNumber))
    : null;
  const availabilityBadge = availabilityStatus && (
    <span className={styles.availabilityBadge} data-status={availabilityStatus}>
      {availabilityLabels[availabilityStatus]}
    </span>
  );
  const status = availabilityBadge && (
    <div className={`${accessStyles.card} ${styles.rentalStatus}`}>
      <div className={styles.rentalStatusHeader}>
        {availabilityBadge}
        {tenantAcquisition && <p>{tenantAcquisition.durationLabel}</p>}
      </div>
      {tenantAcquisition && (
        <div className={styles.rentalDates}>
          <dl>
            <dt>Umowa pośrednictwa</dt>
            <dd><time dateTime={tenantAcquisition.brokerageAgreementSignedOn}>
              {formatCalendarDate(tenantAcquisition.brokerageAgreementSignedOn)}
            </time></dd>
          </dl>
          <span className={styles.rentalDateArrow} aria-hidden="true">→</span>
          <dl>
            <dt>Znalezienie najemców</dt>
            <dd><time dateTime={tenantAcquisition.tenantsFoundOn}>
              {formatCalendarDate(tenantAcquisition.tenantsFoundOn)}
            </time></dd>
          </dl>
        </div>
      )}
    </div>
  );
  const photos = await getPropertyGallery(offerNumber, "publicPhotos", media.photos);
  const [mainPhoto, ...galleryPhotos] = photos;
  const mainPhotoSizes = galleryPhotos.length
    ? "(min-width: 80rem) 51rem, (min-width: 40rem) 65vw, 92vw"
    : "(min-width: 80rem) 72rem, 92vw";

  return (
    <div className={styles.page}>
      <header className={styles.masthead}>
        <div className={`${styles.container} ${styles.mastheadInner}`}>
          <a className={styles.brand} href="/pl">
            <img src="/logo-header.png" alt="" width={42} height={42} />
            <span>SERPAKOWSKI <small>Nieruchomości</small></span>
          </a>
          <a className={styles.mastheadLink} href="#kontakt">Kontakt</a>
        </div>
      </header>

      <main className={styles.container}>
        <PropertyClientAccess offerId={offerId} status={status} />
        <section className={styles.hero} aria-labelledby="property-title">
          <div className={`${styles.heroText}${pricing ? ` ${styles.pricedHeroText}` : ""}`}>
            <div>
              <p className={styles.offerNumber}>Oferta <span>{offerNumber}</span></p>
              <h1 id="property-title">{location.streetAddress}</h1>
              <dl className={styles.location}>
                <dt>Lokalizacja</dt>
                <dd>{location.city}, {location.country}</dd>
              </dl>
            </div>
            {!refinedOffer && media.youtubeVideoId && (
              <a className={styles.videoShortcut} href="#spacer-wideo">Zobacz spacer wideo</a>
            )}
          </div>

          {pricing && (
            <section className={styles.pricing} aria-label="Koszty i warunki najmu">
              <div className={styles.pricingCards}>
                <div className={styles.pricingCard}>
                  <h2>Czynsz najmu</h2>
                  <div>
                    <p className={styles.pricingAmount}>{formatZloty(pricing.baseRent)}</p>
                    <p className={styles.pricingSecondary}>+ {formatZloty(pricing.administrativeCharge)} opłat adm.</p>
                  </div>
                  <div className={styles.pricingBreakdown}>
                    <p>Razem: <span>{formatZloty(pricing.baseRent + pricing.administrativeCharge)}/mies.</span></p>
                    <p className={styles.pricingSecondary}>+ prąd wg zużycia</p>
                  </div>
                </div>
                <div className={`${styles.pricingCard} ${styles.commissionCard}`}>
                  <h2>Prowizja dla najemcy</h2>
                  <div>
                    <p className={styles.pricingAmount}>{formatZloty(pricing.tenantCommission)}</p>
                    <p className={styles.pricingSecondary}>Bez prowizji</p>
                  </div>
                  <div className={styles.pricingBreakdown}>
                    <p className={styles.pricingSecondary}>Pakiet właściciela</p>
                    <a href={pricing.ownerPackage.href}>{pricing.ownerPackage.name} <span aria-hidden="true">→</span></a>
                  </div>
                </div>
              </div>
              {availabilityStatus === "rented" && (
                <p className={styles.pricingContext}>Kwoty i warunki z ostatniej oferty.</p>
              )}
            </section>
          )}

          <section aria-label="Zdjęcia nieruchomości">
            {offerNumber === pilotGalleryProperty && mainPhoto ? (
              <PropertyPhotoCarousel photos={photos} sizes="(min-width: 80rem) 72rem, 92vw" />
            ) : <div className={styles.gallery}>
              {mainPhoto ? (
                <img
                  className={styles.mainPhoto}
                  src={mainPhoto.url}
                  srcSet={mainPhoto.srcSet}
                  sizes={mainPhoto.srcSet ? mainPhotoSizes : undefined}
                  alt={mainPhoto.alt}
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className={`${styles.placeholder} ${styles.mainPhoto}`}>
                  <div className={styles.placeholderLabel}>
                    <span className={styles.photoIcon} aria-hidden="true" />
                    <p>Zdjęcia nieruchomości</p>
                    <small>Zdjęcia w przygotowaniu</small>
                  </div>
                </div>
              )}
              {galleryPhotos.length > 0 ? (
                <ul className={styles.gallerySide}>
                  {galleryPhotos.map((photo, index) => (
                    <li key={`${photo.url}-${index}`}>
                      <img
                        src={photo.url}
                        srcSet={photo.srcSet}
                        sizes={photo.srcSet ? "(min-width: 80rem) 21rem, (min-width: 40rem) 27vw, 46vw" : undefined}
                        alt={photo.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    </li>
                  ))}
                </ul>
              ) : !mainPhoto && (
                <div className={styles.gallerySide} aria-hidden="true">
                  <div className={styles.placeholder}><span className={styles.photoIcon} /></div>
                  <div className={styles.placeholder}><span className={styles.photoIcon} /></div>
                </div>
              )}
            </div>}
          </section>
        </section>

        <div className={`${styles.detailsGrid}${refinedOffer ? ` ${styles.refinedDetailsGrid}` : ""}`}>
          <div className={`${styles.card} ${styles.details}`}>
            <section aria-labelledby="informacje">
              <h2 id="informacje">Informacje o nieruchomości</h2>
              <dl className={styles.facts}>
                <div><dt>Czynsz</dt><dd>{rent ?? pending}</dd></div>
                {features.map(({ label, value }) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </section>
            {publicDescription !== "" && (
              <section aria-labelledby="opis">
                <h2 id="opis">Opis nieruchomości</h2>
                <p>{refinedOffer ? intro : publicDescription ?? pending}</p>
                {refinedOffer && remainingDescription.length > 0 && (
                  <details className={styles.descriptionDisclosure}>
                    <summary>
                      <span className={styles.descriptionMore}>Czytaj więcej</span>
                      <span className={styles.descriptionLess}>Zwiń opis</span>
                      <span className={styles.descriptionChevron} aria-hidden="true" />
                    </summary>
                    <div className={styles.descriptionParagraphs}>
                      {remainingDescription.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                    </div>
                  </details>
                )}
              </section>
            )}
          </div>

          <div className={styles.presentation}>
            <section className={`${styles.card} ${styles.video}`} id="spacer-wideo" aria-labelledby="video-title">
              <h2 id="video-title">Spacer wideo</h2>
              {media.youtubeVideoId
                ? <PropertyWalkthrough youtubeVideoId={media.youtubeVideoId} />
                : <p>Spacer wideo w przygotowaniu.</p>}
            </section>

            <section className={`${styles.card} ${styles.plan}`} aria-labelledby="rzut">
              <h2 id="rzut">{refinedOffer ? "Plan 2D" : "Rzut 2D"}</h2>
              {media.floorPlan ? (
                <img src={media.floorPlan.url} alt={media.floorPlan.alt} loading="lazy" referrerPolicy="no-referrer" />
              ) : refinedOffer ? (
                <p className={styles.planPending}>Plan 2D w przygotowaniu.</p>
              ) : (
                <div className={`${styles.placeholder} ${styles.planPlaceholder}`}>
                  <div className={styles.placeholderLabel}>
                    <span className={styles.planIcon} aria-hidden="true" />
                    <p>Rzut w przygotowaniu</p>
                  </div>
                </div>
              )}
            </section>
          </div>

          <section className={`${styles.card} ${styles.contact}${refinedOffer ? ` ${styles.compactContact}` : ""}`} id="kontakt" aria-labelledby="contact-title">
            <h2 id="contact-title">Kontakt z agencją</h2>
            <p>Zapytaj o ofertę <strong>{offerNumber}</strong>.</p>
            <address className={styles.contactLinks}>
              <a href="tel:+48453053969">+48 453 053 969</a>
              <a href="mailto:kontakt@serpakowski.pl">kontakt@serpakowski.pl</a>
            </address>
            <div className={styles.contactInquiry}>
              <h3>Zapytaj o to mieszkanie</h3>
              <p>Masz pytanie dotyczące tej nieruchomości? Zostaw numer telefonu, a skontaktujemy się z Tobą.</p>
              <PropertyInquiryForm offerNumber={offerNumber} compact={refinedOffer} />
            </div>
          </section>
        </div>

      </main>
    </div>
  );
}
