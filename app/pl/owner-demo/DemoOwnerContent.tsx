import PortalSection from "../oferta/[offerId]/PortalSection";
import PropertyPhotoCarousel from "../oferta/[offerId]/PropertyPhotoCarousel";
import settlementStyles from "../oferta/[offerId]/agency-settlements.module.css";
import reportStyles from "../oferta/[offerId]/owner-area.module.css";
import propertyStyles from "../oferta/[offerId]/property.module.css";
import portalStyles from "../oferta/[offerId]/rental-portal.module.css";
import { demoOwnerData } from "./demo-data";
import styles from "./demo-owner-content.module.css";

function formatZloty(amount: number) {
  return `${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")}\u00a0zł`;
}

function DemoDate({ value }: { value: string }) {
  return <time dateTime={value}>{value.split("-").reverse().join(".")}</time>;
}

export function DemoRentalStatus() {
  const { brokerageAgreementSignedOn, tenantsFoundOn, durationLabel } = demoOwnerData.rental;

  return (
    <div className={`${styles.rentalStatus} ${propertyStyles.rentalStatus}`}>
      <div className={propertyStyles.rentalStatusHeader}>
        <span className={propertyStyles.availabilityBadge} data-status="rented">Wynajęte</span>
        <p>{durationLabel}</p>
      </div>
      <div className={propertyStyles.rentalDates}>
        <dl>
          <dt>Umowa pośrednictwa</dt>
          <dd><DemoDate value={brokerageAgreementSignedOn} /></dd>
        </dl>
        <span className={propertyStyles.rentalDateArrow} aria-hidden="true">→</span>
        <dl>
          <dt>Znalezienie najemców</dt>
          <dd><DemoDate value={tenantsFoundOn} /></dd>
        </dl>
      </div>
    </div>
  );
}

function installmentStatus(paid: boolean) {
  return paid ? "Opłacono" : "Oczekuje na płatność";
}

function DemoInstallmentSchedule() {
  return (
    <table className={settlementStyles.schedule} role="table" aria-label="Harmonogram rat">
      <thead role="rowgroup">
        <tr role="row">
          <th role="columnheader" scope="col">Rata</th>
          <th role="columnheader" scope="col">Termin płatności</th>
          <th role="columnheader" scope="col">Kwota</th>
          <th role="columnheader" scope="col">Status</th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        {demoOwnerData.settlement.installments.map(({ number, dueOn, amount, paid }) => (
          <tr role="row" key={number}>
            <td role="cell"><span className={settlementStyles.mobileLabel} aria-hidden="true">Rata</span>{number}</td>
            <td role="cell">
              <span className={settlementStyles.mobileLabel} aria-hidden="true">Termin płatności</span>
              <DemoDate value={dueOn} />
            </td>
            <td role="cell"><span className={settlementStyles.mobileLabel} aria-hidden="true">Kwota</span>{formatZloty(amount)}</td>
            <td role="cell">
              <span className={settlementStyles.mobileLabel} aria-hidden="true">Status</span>
              <span className={portalStyles.badge} data-tone={paid ? "positive" : undefined}>{installmentStatus(paid)}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function DemoSettlements({ headingLevel }: { headingLevel: 3 | 5 }) {
  const { installments, monthlyInstallment, total, paid, remaining, next } = demoOwnerData.settlement;
  const Heading = `h${headingLevel}` as const;

  return (
    <>
      <dl className={settlementStyles.nextPayment}>
        <div>
          <dt>Następna płatność</dt>
          <dd><DemoDate value={next.dueOn} /><span>{formatZloty(next.amount)}</span></dd>
        </div>
      </dl>
      <div className={styles.settlement}>
        <div className={styles.settlementHeading}>
          <div>
            <Heading className={styles.commissionTitle}>Prowizja za pośrednictwo</Heading>
            <p className={portalStyles.muted}>{installments.length} rat po {formatZloty(monthlyInstallment)}</p>
          </div>
          <span className={portalStyles.badge}>Najem Split</span>
        </div>
        <dl className={settlementStyles.totals}>
          <div><dt>Łączna kwota</dt><dd>{formatZloty(total)}</dd></div>
          <div><dt>Opłacono</dt><dd>{formatZloty(paid)}</dd></div>
          <div><dt>Pozostało do zapłaty</dt><dd>{formatZloty(remaining)}</dd></div>
        </dl>
        <ol className={`${settlementStyles.progress} ${styles.progress}`} role="list" aria-label="Postęp spłaty rat">
          {installments.map(({ number, paid: isPaid }) => {
            const label = `Rata ${number}: ${installmentStatus(isPaid)}`;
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
            <span className={settlementStyles.showLabel}>Zobacz szczegóły</span>
            <span className={settlementStyles.hideLabel}>Ukryj szczegóły</span>
          </summary>
          <DemoInstallmentSchedule />
        </details>
      </div>
    </>
  );
}

function DemoDocuments() {
  return (
    <>
      <p className={portalStyles.intro}>Przykładowa lista dokumentów dostępnych dla właściciela.</p>
      <ul className={styles.documents} role="list" aria-label="Dokumenty demonstracyjne">
        {demoOwnerData.documents.map((document) => (
          <li key={document}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
              strokeLinejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6z M14 3v5h4 M9 12h6 M9 16h6" /></svg>
            {document}
          </li>
        ))}
      </ul>
    </>
  );
}

function DemoReport({ id, headingLevel }: { id: string; headingLevel: 3 | 5 }) {
  return (
    <>
      <PortalSection id={`${id}-statistics`} title="Statystyki" icon="statistics" headingLevel={headingLevel}>
        <div>
          <dl className={reportStyles.statistics}>
            {demoOwnerData.statistics.map(({ label, value }) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <p className={reportStyles.statisticsNote}>Statystyki uzupełniane przez agencję.</p>
        </div>
      </PortalSection>
      <PortalSection id={`${id}-viewings`} title="Prezentacje" icon="viewings" headingLevel={headingLevel}>
        <ul className={reportStyles.entries} role="list">
          {demoOwnerData.viewings.map(({ date, time, status }) => (
            <li key={`${date}T${time}`}>
              <div className={reportStyles.viewingHeader}>
                <span><DemoDate value={date} /> · <time dateTime={time}>{time}</time></span>
                <span className={reportStyles.status}>{status}</span>
              </div>
            </li>
          ))}
        </ul>
      </PortalSection>
      <PortalSection id={`${id}-updates`} title="Aktualizacje" icon="updates" headingLevel={headingLevel}>
        <ul className={reportStyles.entries} role="list">
          {demoOwnerData.updates.map(({ date, message }) => (
            <li key={date}>
              <DemoDate value={date} />
              <p className={reportStyles.entryText}>{message}</p>
            </li>
          ))}
        </ul>
      </PortalSection>
    </>
  );
}

export function DemoOwnerSections({ compact = false }: { compact?: boolean }) {
  const id = compact ? "owner-demo-widget" : "owner-demo";
  const name = compact ? `${id}-sections` : undefined;
  const headingLevel = compact ? 4 : 2;
  const subheadingLevel = compact ? 5 : 3;

  return (
    <div className={`${portalStyles.portal} ${styles.sections}`}>
      <PortalSection id={`${id}-settlements`} title="Rozliczenia z agencją" icon="settlement" headingLevel={headingLevel}
        name={name} open={compact || undefined}>
        <DemoSettlements headingLevel={subheadingLevel} />
      </PortalSection>
      <PortalSection id={`${id}-documents`} title="Dokumenty" icon="documents" name={name} headingLevel={headingLevel}>
        <DemoDocuments />
      </PortalSection>
      <PortalSection id={`${id}-report`} title="Raport właściciela" icon="report" name={name} headingLevel={headingLevel}>
        <DemoReport id={id} headingLevel={subheadingLevel} />
      </PortalSection>
      <PortalSection id={`${id}-photos`} title="Zdjęcia dla właściciela" icon="photos" name={name} headingLevel={headingLevel}>
        <div className={styles.gallery}>
          <p className={portalStyles.intro}>Przykładowa galeria z planszami demonstracyjnymi.</p>
          <PropertyPhotoCarousel photos={demoOwnerData.photos} sizes={compact ? "(min-width: 48rem) 55vw, 90vw" : "(min-width: 80rem) 68rem, 90vw"} lazy />
        </div>
      </PortalSection>
    </div>
  );
}
