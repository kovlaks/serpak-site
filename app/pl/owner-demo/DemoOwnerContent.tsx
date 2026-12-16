import PortalSection from "../oferta/[offerId]/PortalSection";
import PropertyPhotoCarousel from "../oferta/[offerId]/PropertyPhotoCarousel";
import settlementStyles from "../oferta/[offerId]/agency-settlements.module.css";
import reportStyles from "../oferta/[offerId]/owner-area.module.css";
import propertyStyles from "../oferta/[offerId]/property.module.css";
import portalStyles from "../oferta/[offerId]/rental-portal.module.css";
import { demoCopy, translateDemoLabel, type DemoCopy } from "./demo-copy";
import { demoOwnerData } from "./demo-data";
import styles from "./demo-owner-content.module.css";
import { fullDemoOwnerData } from "./full-demo-data";

type DemoData = typeof demoOwnerData | typeof fullDemoOwnerData;
type DemoLocale = keyof typeof demoCopy;
type CompactSettlement = typeof demoOwnerData.settlement;

const updateDateOptions = {
  day: "2-digit",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
} as const;
const updateDateFormats = {
  pl: new Intl.DateTimeFormat("pl-PL", updateDateOptions),
  ru: new Intl.DateTimeFormat("ru-RU", updateDateOptions),
  en: new Intl.DateTimeFormat("en-GB", updateDateOptions),
};
const englishDateFormat = new Intl.DateTimeFormat("en-GB", { ...updateDateOptions, day: "numeric" });
const finalInstallmentLabels = {
  pl: "ostatnia rata",
  ru: "последний платёж",
  en: "final instalment",
};

export function formatZloty(amount: number, locale?: DemoLocale) {
  const [whole, grosz] = amount.toFixed(Number.isInteger(amount) ? 0 : 2).split(".");
  const zlotys = whole.replace(/\B(?=(\d{3})+(?!\d))/g, locale === "en" ? "," : "\u00a0");
  if (locale === "en") return `PLN ${zlotys}${grosz ? `.${grosz}` : ""}`;
  return `${zlotys}${grosz ? `,${grosz}` : ""}\u00a0zł`;
}

export function DemoDate({ value, locale }: { value: string; locale?: DemoLocale }) {
  const text = locale === "en" ? englishDateFormat.format(new Date(value)) : value.split("-").reverse().join(".");
  return <time dateTime={value}>{text}</time>;
}

export function DemoRentalStatus({ rental = demoOwnerData.rental, locale = "pl", presentationLocale }: {
  rental?: typeof demoOwnerData.rental & { status?: string; brokerageAgreementLabel?: string };
  locale?: DemoLocale;
  presentationLocale?: DemoLocale;
}) {
  const copy = demoCopy[locale];
  const { brokerageAgreementSignedOn, tenantsFoundOn, durationLabel,
    status = copy.rented, brokerageAgreementLabel = copy.brokerageAgreement } = rental;

  return (
    <div className={`${styles.rentalStatus} ${propertyStyles.rentalStatus}`}>
      <div className={propertyStyles.rentalStatusHeader}>
        <span className={propertyStyles.availabilityBadge} data-status="rented">{translateDemoLabel(status, locale)}</span>
        <p>{translateDemoLabel(durationLabel, locale)}</p>
      </div>
      <div className={propertyStyles.rentalDates}>
        <dl>
          <dt>{brokerageAgreementLabel}</dt>
          <dd><DemoDate value={brokerageAgreementSignedOn} locale={presentationLocale} /></dd>
        </dl>
        <span className={propertyStyles.rentalDateArrow} aria-hidden="true">→</span>
        <dl>
          <dt>{copy.tenantsFound}</dt>
          <dd><DemoDate value={tenantsFoundOn} locale={presentationLocale} /></dd>
        </dl>
      </div>
    </div>
  );
}

function installmentStatus(paid: boolean, copy: DemoCopy) {
  return paid ? copy.paid : copy.pending;
}

function DemoInstallmentSchedule({ installments, copy, presentationLocale }: {
  installments: DemoData["settlement"]["installments"];
  copy: DemoCopy;
  presentationLocale?: DemoLocale;
}) {
  return (
    <table className={settlementStyles.schedule} role="table" aria-label={copy.schedule}>
      <thead role="rowgroup">
        <tr role="row">
          <th role="columnheader" scope="col">{copy.installment}</th>
          <th role="columnheader" scope="col">{copy.dueDate}</th>
          <th role="columnheader" scope="col">{copy.amount}</th>
          <th role="columnheader" scope="col">{copy.status}</th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        {installments.map(({ number, dueOn, amount, paid }) => (
          <tr role="row" key={number}>
            <td role="cell"><span className={settlementStyles.mobileLabel} aria-hidden="true">{copy.installment}</span>{number}</td>
            <td role="cell">
              <span className={settlementStyles.mobileLabel} aria-hidden="true">{copy.dueDate}</span>
              <DemoDate value={dueOn} locale={presentationLocale} />
            </td>
            <td role="cell">
              <span className={settlementStyles.mobileLabel} aria-hidden="true">{copy.amount}</span>
              {formatZloty(amount, presentationLocale)}
            </td>
            <td role="cell">
              <span className={settlementStyles.mobileLabel} aria-hidden="true">{copy.status}</span>
              <span className={portalStyles.badge} data-tone={paid ? "positive" : undefined}>{installmentStatus(paid, copy)}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function DemoSettlements({ data, headingLevel, locale, settlementOverride, presentationLocale }: {
  data: DemoData;
  headingLevel: 3 | 5;
  locale: DemoLocale;
  settlementOverride?: CompactSettlement;
  presentationLocale?: DemoLocale;
}) {
  const copy = demoCopy[locale];
  const settlement = settlementOverride ?? data.settlement;
  const { installments, monthlyInstallment, total, paid, remaining, next } = settlement;
  const finalInstallment = installments[installments.length - 1];
  const monthlyAmount = formatZloty(monthlyInstallment, presentationLocale);
  const installmentSummary = settlementOverride && finalInstallment.amount !== monthlyInstallment
    ? `${copy.installmentSummary(installments.length - 1, monthlyAmount)} + ${finalInstallmentLabels[locale]} ${formatZloty(finalInstallment.amount, presentationLocale)}`
    : copy.installmentSummary(installments.length, monthlyAmount);
  const Heading = `h${headingLevel}` as const;

  return (
    <>
      <dl className={settlementStyles.nextPayment}>
        <div>
          <dt>{copy.nextPayment}</dt>
          <dd><DemoDate value={next.dueOn} locale={presentationLocale} /><span>{formatZloty(next.amount, presentationLocale)}</span></dd>
        </div>
      </dl>
      <div className={styles.settlement}>
        <div className={styles.settlementHeading}>
          <div>
            <Heading className={styles.commissionTitle}>{copy.commission}</Heading>
            <p className={portalStyles.muted}>{installmentSummary}</p>
          </div>
          <span className={portalStyles.badge}>{"property" in data ? translateDemoLabel(data.property.packageName, locale) : copy.split}</span>
        </div>
        <dl className={settlementStyles.totals}>
          <div><dt>{copy.total}</dt><dd>{formatZloty(total, presentationLocale)}</dd></div>
          <div><dt>{copy.paid}</dt><dd>{formatZloty(paid, presentationLocale)}</dd></div>
          <div><dt>{copy.remaining}</dt><dd>{formatZloty(remaining, presentationLocale)}</dd></div>
        </dl>
        <ol className={`${settlementStyles.progress} ${styles.progress}`} role="list" aria-label={copy.progress}>
          {installments.map(({ number, paid: isPaid }) => {
            const label = `${copy.installment} ${number}: ${installmentStatus(isPaid, copy)}`;
            return (
              <li key={number} className={settlementStyles.step} data-state={isPaid ? "paid" : "pending"} title={label}>
                <span className={settlementStyles.marker} aria-hidden="true">{isPaid && "✓"}</span>
                <span className={settlementStyles.visuallyHidden}>{label}</span>
              </li>
            );
          })}
        </ol>
        <details>
          <summary className={settlementStyles.toggle}>
            <span className={settlementStyles.showLabel}>{copy.showDetails}</span>
            <span className={settlementStyles.hideLabel}>{copy.hideDetails}</span>
          </summary>
          {"interest" in data.settlement && (
            <dl className={settlementStyles.instructions}>
              <div><dt>{copy.interest}</dt><dd>{formatZloty(data.settlement.interest, presentationLocale)}</dd></div>
            </dl>
          )}
          <DemoInstallmentSchedule installments={installments} copy={copy} presentationLocale={presentationLocale} />
        </details>
      </div>
    </>
  );
}

function DemoDocuments({ documents, locale }: { documents: DemoData["documents"]; locale: DemoLocale }) {
  const copy = demoCopy[locale];
  return (
    <>
      <p className={portalStyles.intro}>{copy.documentsIntro}</p>
      <ul className={styles.documents} role="list" aria-label={copy.demoDocuments}>
        {documents.map((document) => {
          const title = typeof document === "string" ? document : document.title;
          return (
            <li key={title}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
                strokeLinejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6z M14 3v5h4 M9 12h6 M9 16h6" /></svg>
              {typeof document === "string" ? translateDemoLabel(title, locale) : (
                <div className={styles.documentDetails}>
                  <span>{translateDemoLabel(title, locale)}</span>
                  <span className={portalStyles.muted}><DemoDate value={document.date} /></span>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}

export function DemoReport({ data, id, headingLevel, locale, presentationLocale }: {
  data: DemoData & { statisticsSource?: string; statisticsSourceLabel?: string; updatesTitle?: string };
  id: string;
  headingLevel: 3 | 5;
  locale: DemoLocale;
  presentationLocale?: DemoLocale;
}) {
  const copy = demoCopy[locale];
  const updateDateFormat = presentationLocale === "en" ? englishDateFormat : updateDateFormats[locale];
  const { statisticsSource, statisticsSourceLabel = copy.statisticsSource } = data;
  return (
    <>
      <PortalSection id={`${id}-statistics`} title={copy.statistics} icon="statistics" headingLevel={headingLevel}>
        <div>
          <dl className={reportStyles.statistics}>
            {data.statistics.map(({ label, value }, index) => (
              <div key={label}>
                <dt>{translateDemoLabel(label, locale)}</dt>
                <dd>
                  {value}
                  {index === 0 && statisticsSource && (
                    <span className={reportStyles.metricSource}>{statisticsSourceLabel}: {statisticsSource}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className={reportStyles.statisticsNote}>
            {copy.statisticsNote}
            {"statisticsUpdatedAt" in data && (
              <>
                {" "}{copy.demoStatistics}.<br />
                {copy.statisticsUpdated}{" "}
                <time dateTime={data.statisticsUpdatedAt}>{updateDateFormat.format(new Date(data.statisticsUpdatedAt))}</time>
                {locale !== "ru" && "."}
              </>
            )}
          </p>
        </div>
      </PortalSection>
      <PortalSection id={`${id}-viewings`} title={copy.viewings} icon="viewings" headingLevel={headingLevel}>
        <ul className={reportStyles.entries} role="list">
          {data.viewings.map((viewing) => (
            <li key={`${viewing.date}T${viewing.time}`}>
              <div className={reportStyles.viewingHeader}>
                <span><DemoDate value={viewing.date} locale={presentationLocale} /> · <time dateTime={viewing.time}>{viewing.time}</time></span>
                <span className={reportStyles.status}>{translateDemoLabel(viewing.status, locale)}</span>
              </div>
              {"feedback" in viewing && <p className={reportStyles.entryText}>{translateDemoLabel(viewing.feedback, locale)}</p>}
            </li>
          ))}
        </ul>
      </PortalSection>
      <PortalSection id={`${id}-updates`} title={data.updatesTitle ?? copy.updates} icon="updates" headingLevel={headingLevel}>
        <ul className={reportStyles.entries} role="list">
          {data.updates.map((update) => (
            <li key={"time" in update ? `${update.date}T${update.time}` : `${update.date}-${update.message}`}>
              {"time" in update ? (
                <time dateTime={`${update.date}T${update.time}`}>
                  {updateDateFormat.format(new Date(update.date))}, {update.time}
                </time>
              ) : <DemoDate value={update.date} locale={presentationLocale} />}
              <p className={reportStyles.entryText}>{translateDemoLabel(update.message, locale)}</p>
            </li>
          ))}
        </ul>
      </PortalSection>
    </>
  );
}

function DemoRentalDetails({ locale }: { locale: DemoLocale }) {
  const copy = demoCopy[locale];
  const { property, rental } = fullDemoOwnerData;

  return (
    <PortalSection id="owner-demo-rental-details" title={copy.rentalDetails} icon="details" headingLevel={2}
      summary={copy.rentSummary(formatZloty(property.rent))}>
      <dl className={portalStyles.facts}>
        <div><dt>{copy.propertyNumber}</dt><dd>{property.id}</dd></div>
        <div><dt>{copy.propertyType}</dt><dd>{translateDemoLabel(property.type, locale)}</dd></div>
        <div><dt>{copy.roomCount}</dt><dd>{property.rooms}</dd></div>
        <div><dt>{copy.area}</dt><dd>{property.areaSqm} m²</dd></div>
        <div><dt>{copy.rentalAgreement}</dt><dd><DemoDate value={rental.agreementSignedOn} /></dd></div>
        <div><dt>{copy.handover}</dt><dd><DemoDate value={rental.handoverOn} /></dd></div>
        <div><dt>{copy.rentalStart}</dt><dd><DemoDate value={rental.moveInOn} /></dd></div>
        <div><dt>{copy.rentalPeriod}</dt><dd>{copy.rentalDuration(property.rentalMonths)}</dd></div>
        <div><dt>{copy.rent}</dt><dd>{formatZloty(property.rent)}</dd></div>
        <div><dt>{copy.administrativeFees}</dt><dd>{formatZloty(property.adminFee)}</dd></div>
        <div><dt>{copy.totalMonthly}</dt><dd>{formatZloty(property.totalMonthly)}</dd></div>
        <div><dt>{copy.deposit}</dt><dd>{formatZloty(property.deposit)}</dd></div>
        <div><dt>{copy.tenantCommission}</dt><dd>{formatZloty(property.tenantCommission)}</dd></div>
        <div><dt>{copy.ownerPackage}</dt><dd>{translateDemoLabel(property.packageName, locale)}</dd></div>
      </dl>
    </PortalSection>
  );
}

const photoCards: Readonly<Partial<Record<string, {
  color: string;
  longTitle?: boolean;
  ru: { title: string; fullTitle?: string };
  en: { title: string };
}>>> = {
  "/owner-demo/salon.webp": {
    color: "#e9e8e0",
    ru: { title: "Гостиная" },
    en: { title: "Living Room" },
  },
  "/owner-demo/kuchnia.webp": {
    color: "#efe8dd",
    ru: { title: "Кухня" },
    en: { title: "Kitchen" },
  },
  "/owner-demo/sypialnia.webp": {
    color: "#eae4ed",
    ru: { title: "Спальня" },
    en: { title: "Bedroom" },
  },
  "/owner-demo/lazienka.webp": {
    color: "#e2e9e9",
    ru: { title: "Ванная", fullTitle: "Ванная комната" },
    en: { title: "Bathroom" },
  },
  "/owner-demo/przedpokoj.webp": {
    color: "#eee6de",
    ru: { title: "Прихожая" },
    en: { title: "Hallway" },
  },
  "/owner-demo/dokumentacja.webp": {
    color: "#e2e7e3",
    longTitle: true,
    ru: { title: "Фотофиксация состояния квартиры" },
    en: { title: "Property Condition Documentation" },
  },
};

const photoCopy = {
  ru: {
    caption: "Демонстрационное изображение",
    previous: "Предыдущее фото",
    next: "Следующее фото",
    thumbnails: "Миниатюры фотографий",
    show: (position: number, count: number, alt: string) => `Показать фото ${position} из ${count} - ${alt}`,
  },
  en: {
    caption: "Demonstration image",
    previous: "Previous photo",
    next: "Next photo",
    thumbnails: "Photo thumbnails",
    show: (position: number, count: number, alt: string) => `Show photo ${position} of ${count} · ${alt}`,
  },
};

export function DemoPhotoCaptionCover({ url, locale = "pl" }: { url: string; locale?: DemoLocale }) {
  const card = photoCards[url];
  if (!card) return null;

  const title = locale === "pl" ? undefined : card[locale].title;
  // Match the flat background behind the wording in the shared card artwork.
  const inset = title ? (card.longTitle ? "40% 8% 30%" : "40% 15% 30%") : "57% 26% 30%";
  return (
    <span className={styles.photoOverlay} aria-hidden="true">
      <span style={{ backgroundColor: card.color, inset }}>
        {title && <span className={card.longTitle ? styles.longPhotoOverlayTitle : styles.photoOverlayTitle}>{title}</span>}
      </span>
    </span>
  );
}

export function DemoPhotoGallery({ photos, compact, locale, hideEmbeddedCaptions = false }: {
  photos: DemoData["photos"];
  compact: boolean;
  locale: DemoLocale;
  hideEmbeddedCaptions?: boolean;
}) {
  const copy = locale === "pl" ? undefined : photoCopy[locale];
  const cards = locale === "pl" ? undefined : photos.map(({ url }) => {
    const card = photoCards[url];
    if (!card) return undefined;
    const title = locale === "ru" && !compact ? card.ru.fullTitle ?? card.ru.title : card[locale].title;
    return { title, color: card.color, longTitle: card.longTitle };
  });
  const localizedPhotos = cards && copy ? photos.map((photo, index) => {
    const card = cards[index];
    return card ? { ...photo, alt: hideEmbeddedCaptions ? card.title : `${card.title} · ${copy.caption}` } : photo;
  }) : photos;
  const overlays = hideEmbeddedCaptions
    ? photos.map(({ url }) => <DemoPhotoCaptionCover key={url} url={url} locale={locale} />)
    : copy && cards?.map((card) => card && (
      <span className={compact ? styles.photoOverlay : `${styles.photoOverlay} ${styles.fullPhotoOverlay}`} aria-hidden="true">
        <span style={{ backgroundColor: card.color }}>
          <span className={card.longTitle ? styles.longPhotoOverlayTitle : styles.photoOverlayTitle}>{card.title}</span>
          <span>{copy.caption}</span>
        </span>
      </span>
    ));

  return (
    <div className={styles.gallery}>
      {!hideEmbeddedCaptions && <p className={portalStyles.intro}>{demoCopy[locale].galleryIntro}</p>}
      <PropertyPhotoCarousel
        photos={localizedPhotos}
        sizes={compact ? "(min-width: 48rem) 55vw, 90vw" : "(min-width: 80rem) 68rem, 90vw"}
        labels={copy ? {
          previous: copy.previous,
          next: copy.next,
          thumbnails: copy.thumbnails,
          show: localizedPhotos.map(({ alt }, index) => copy.show(index + 1, localizedPhotos.length, alt)),
        } : undefined}
        overlays={overlays}
        lazy
      />
    </div>
  );
}

export function DemoOwnerSections({ compact = false, locale = "pl", settlementOverride }: {
  compact?: boolean;
  locale?: DemoLocale;
  settlementOverride?: CompactSettlement;
}) {
  const copy = demoCopy[locale];
  const data = compact ? demoOwnerData : fullDemoOwnerData;
  const id = compact ? "owner-demo-widget" : "owner-demo";
  const name = compact ? `${id}-sections` : undefined;
  const headingLevel = compact ? 4 : 2;
  const subheadingLevel = compact ? 5 : 3;

  return (
    <div className={`${portalStyles.portal} ${styles.sections}`}>
      <PortalSection id={`${id}-settlements`} title={copy.settlements} icon="settlement" headingLevel={headingLevel}
        name={name} open={compact || undefined}>
        <DemoSettlements data={data} headingLevel={subheadingLevel} locale={locale}
          settlementOverride={compact ? settlementOverride : undefined} />
      </PortalSection>
      <PortalSection id={`${id}-documents`} title={copy.documents} icon="documents" name={name} headingLevel={headingLevel}>
        <DemoDocuments documents={data.documents} locale={locale} />
      </PortalSection>
      {!compact && <DemoRentalDetails locale={locale} />}
      <PortalSection id={`${id}-report`} title={copy.report} icon="report" name={name} headingLevel={headingLevel}>
        <DemoReport data={data} id={id} headingLevel={subheadingLevel} locale={locale} />
      </PortalSection>
      <PortalSection id={`${id}-photos`} title={copy.photos} icon="photos" name={name} headingLevel={headingLevel}>
        <DemoPhotoGallery photos={data.photos} compact={compact} locale={locale} />
      </PortalSection>
    </div>
  );
}
