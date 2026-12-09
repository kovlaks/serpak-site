import PortalSection from "../oferta/[offerId]/PortalSection";
import PropertyPhotoCarousel from "../oferta/[offerId]/PropertyPhotoCarousel";
import settlementStyles from "../oferta/[offerId]/agency-settlements.module.css";
import reportStyles from "../oferta/[offerId]/owner-area.module.css";
import propertyStyles from "../oferta/[offerId]/property.module.css";
import portalStyles from "../oferta/[offerId]/rental-portal.module.css";
import { demoOwnerData } from "./demo-data";
import styles from "./demo-owner-content.module.css";
import { fullDemoOwnerData } from "./full-demo-data";

type DemoData = typeof demoOwnerData | typeof fullDemoOwnerData;

const updateDateFormat = new Intl.DateTimeFormat("pl-PL", {
  day: "2-digit",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function formatZloty(amount: number) {
  return `${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")}\u00a0zł`;
}

function DemoDate({ value }: { value: string }) {
  return <time dateTime={value}>{value.split("-").reverse().join(".")}</time>;
}

export function DemoRentalStatus({ rental = demoOwnerData.rental }: {
  rental?: typeof demoOwnerData.rental & { status?: string };
}) {
  const { brokerageAgreementSignedOn, tenantsFoundOn, durationLabel, status = "Wynajęte" } = rental;

  return (
    <div className={`${styles.rentalStatus} ${propertyStyles.rentalStatus}`}>
      <div className={propertyStyles.rentalStatusHeader}>
        <span className={propertyStyles.availabilityBadge} data-status="rented">{status}</span>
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

function DemoInstallmentSchedule({ installments }: { installments: DemoData["settlement"]["installments"] }) {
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
        {installments.map(({ number, dueOn, amount, paid }) => (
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

function DemoSettlements({ data, headingLevel }: { data: DemoData; headingLevel: 3 | 5 }) {
  const { installments, monthlyInstallment, total, paid, remaining, next } = data.settlement;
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
          <span className={portalStyles.badge}>{"property" in data ? data.property.packageName : "Najem Split"}</span>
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
          {"interest" in data.settlement && (
            <dl className={settlementStyles.instructions}>
              <div><dt>Odsetki</dt><dd>{formatZloty(data.settlement.interest)}</dd></div>
            </dl>
          )}
          <DemoInstallmentSchedule installments={installments} />
        </details>
      </div>
    </>
  );
}

function DemoDocuments({ documents }: { documents: DemoData["documents"] }) {
  return (
    <>
      <p className={portalStyles.intro}>Przykładowa lista dokumentów dostępnych dla właściciela.</p>
      <ul className={styles.documents} role="list" aria-label="Dokumenty demonstracyjne">
        {documents.map((document) => {
          const title = typeof document === "string" ? document : document.title;
          return (
            <li key={title}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
                strokeLinejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6z M14 3v5h4 M9 12h6 M9 16h6" /></svg>
              {typeof document === "string" ? title : (
                <div className={styles.documentDetails}>
                  <span>{title}</span>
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

function DemoReport({ data, id, headingLevel }: { data: DemoData; id: string; headingLevel: 3 | 5 }) {
  return (
    <>
      <PortalSection id={`${id}-statistics`} title="Statystyki" icon="statistics" headingLevel={headingLevel}>
        <div>
          <dl className={reportStyles.statistics}>
            {data.statistics.map(({ label, value }, index) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  {value}
                  {index === 0 && "statisticsSource" in data && (
                    <span className={reportStyles.metricSource}>Przykładowe źródło: {data.statisticsSource}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className={reportStyles.statisticsNote}>
            Statystyki uzupełniane przez agencję.
            {"statisticsUpdatedAt" in data && (
              <>
                {" "}Przykładowe dane demonstracyjne.<br />
                Ostatnia aktualizacja statystyk{" "}
                <time dateTime={data.statisticsUpdatedAt}>{updateDateFormat.format(new Date(data.statisticsUpdatedAt))}</time>.
              </>
            )}
          </p>
        </div>
      </PortalSection>
      <PortalSection id={`${id}-viewings`} title="Prezentacje" icon="viewings" headingLevel={headingLevel}>
        <ul className={reportStyles.entries} role="list">
          {data.viewings.map((viewing) => (
            <li key={`${viewing.date}T${viewing.time}`}>
              <div className={reportStyles.viewingHeader}>
                <span><DemoDate value={viewing.date} /> · <time dateTime={viewing.time}>{viewing.time}</time></span>
                <span className={reportStyles.status}>{viewing.status}</span>
              </div>
              {"feedback" in viewing && <p className={reportStyles.entryText}>{viewing.feedback}</p>}
            </li>
          ))}
        </ul>
      </PortalSection>
      <PortalSection id={`${id}-updates`} title="Aktualizacje" icon="updates" headingLevel={headingLevel}>
        <ul className={reportStyles.entries} role="list">
          {data.updates.map((update) => (
            <li key={"time" in update ? `${update.date}T${update.time}` : update.date}>
              {"time" in update ? (
                <time dateTime={`${update.date}T${update.time}`}>
                  {updateDateFormat.format(new Date(update.date))}, {update.time}
                </time>
              ) : <DemoDate value={update.date} />}
              <p className={reportStyles.entryText}>{update.message}</p>
            </li>
          ))}
        </ul>
      </PortalSection>
    </>
  );
}

function DemoRentalDetails() {
  const { property, rental } = fullDemoOwnerData;

  return (
    <PortalSection id="owner-demo-rental-details" title="Informacje o najmie" icon="details" headingLevel={2}
      summary={<>Czynsz: {formatZloty(property.rent)} miesięcznie</>}>
      <dl className={portalStyles.facts}>
        <div><dt>Numer nieruchomości</dt><dd>{property.id}</dd></div>
        <div><dt>Typ nieruchomości</dt><dd>{property.type}</dd></div>
        <div><dt>Liczba pokoi</dt><dd>{property.rooms}</dd></div>
        <div><dt>Powierzchnia</dt><dd>{property.areaSqm} m²</dd></div>
        <div><dt>Podpisanie umowy najmu</dt><dd><DemoDate value={rental.agreementSignedOn} /></dd></div>
        <div><dt>Przekazanie mieszkania</dt><dd><DemoDate value={rental.handoverOn} /></dd></div>
        <div><dt>Początek najmu</dt><dd><DemoDate value={rental.moveInOn} /></dd></div>
        <div><dt>Okres najmu</dt><dd>{property.rentalMonths} miesięcy</dd></div>
        <div><dt>Czynsz najmu</dt><dd>{formatZloty(property.rent)}</dd></div>
        <div><dt>Opłaty administracyjne</dt><dd>{formatZloty(property.adminFee)}</dd></div>
        <div><dt>Razem miesięcznie</dt><dd>{formatZloty(property.totalMonthly)}</dd></div>
        <div><dt>Kaucja</dt><dd>{formatZloty(property.deposit)}</dd></div>
        <div><dt>Prowizja dla najemcy</dt><dd>{formatZloty(property.tenantCommission)}</dd></div>
        <div><dt>Pakiet właściciela</dt><dd>{property.packageName}</dd></div>
      </dl>
    </PortalSection>
  );
}

export function DemoOwnerSections({ compact = false }: { compact?: boolean }) {
  const data = compact ? demoOwnerData : fullDemoOwnerData;
  const id = compact ? "owner-demo-widget" : "owner-demo";
  const name = compact ? `${id}-sections` : undefined;
  const headingLevel = compact ? 4 : 2;
  const subheadingLevel = compact ? 5 : 3;

  return (
    <div className={`${portalStyles.portal} ${styles.sections}`}>
      <PortalSection id={`${id}-settlements`} title="Rozliczenia z agencją" icon="settlement" headingLevel={headingLevel}
        name={name} open={compact || undefined}>
        <DemoSettlements data={data} headingLevel={subheadingLevel} />
      </PortalSection>
      <PortalSection id={`${id}-documents`} title="Dokumenty" icon="documents" name={name} headingLevel={headingLevel}>
        <DemoDocuments documents={data.documents} />
      </PortalSection>
      {!compact && <DemoRentalDetails />}
      <PortalSection id={`${id}-report`} title="Raport właściciela" icon="report" name={name} headingLevel={headingLevel}>
        <DemoReport data={data} id={id} headingLevel={subheadingLevel} />
      </PortalSection>
      <PortalSection id={`${id}-photos`} title="Zdjęcia dla właściciela" icon="photos" name={name} headingLevel={headingLevel}>
        <div className={styles.gallery}>
          <p className={portalStyles.intro}>Przykładowa galeria z planszami demonstracyjnymi.</p>
          <PropertyPhotoCarousel photos={data.photos} sizes={compact ? "(min-width: 48rem) 55vw, 90vw" : "(min-width: 80rem) 68rem, 90vw"} lazy />
        </div>
      </PortalSection>
    </div>
  );
}
