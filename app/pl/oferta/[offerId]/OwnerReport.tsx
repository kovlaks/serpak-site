import type { OwnerReportData } from "../../../../lib/owner-report-schema";
import PortalSection from "./PortalSection";
import styles from "./owner-area.module.css";

const metrics = [
  { key: "inquiries", label: "Zapytania" },
  { key: "scheduledViewings", label: "Umówione prezentacje" },
  { key: "completedViewings", label: "Odbyte prezentacje" },
] as const;

const numberFormat = new Intl.NumberFormat("pl-PL");
const dateFormat = new Intl.DateTimeFormat("pl-PL", { dateStyle: "long", timeZone: "UTC" });

function ReportDate({ date }: { date: string }) {
  return <time dateTime={date}>{dateFormat.format(new Date(date))}</time>;
}

function AdvertisementViews({ statistics }: { statistics: OwnerReportData["statistics"] }) {
  const olx = statistics?.olxViews ?? null;
  const otodom = statistics?.otodomViews ?? null;
  const value = olx !== null && otodom !== null ? BigInt(olx) + BigInt(otodom) : olx ?? otodom;
  let source: string | undefined;
  if (olx !== null && otodom === null) source = "OLX";
  if (olx === null && otodom !== null) source = "Otodom";

  return (
    <div>
      <dt>Wyświetlenia ogłoszeń</dt>
      <dd className={value === null ? styles.metricMissing : undefined}>
        {value === null ? "Brak danych" : numberFormat.format(value)}
        {source && <span className={styles.metricSource}>Dostępne źródło: {source}</span>}
      </dd>
    </div>
  );
}

function ReportStatistics({ statistics }: { statistics: OwnerReportData["statistics"] }) {
  return (
    <>
      <dl className={styles.statistics}>
        <AdvertisementViews statistics={statistics} />
        {statistics && metrics.map(({ key, label }) => {
          const value = statistics[key];
          return (
            <div key={key}>
              <dt>{label}</dt>
              <dd className={value === null ? styles.metricMissing : undefined}>
                {value === null ? "Brak danych" : numberFormat.format(value)}
              </dd>
            </div>
          );
        })}
      </dl>
      {statistics ? (
        <p className={styles.statisticsNote}>
          Agencja uzupełnia statystyki ręcznie.
          {statistics.updatedAt && <> Ostatnia aktualizacja statystyk <ReportDate date={statistics.updatedAt} />.</>}
        </p>
      ) : <p className={styles.statisticsNote}>Brak udostępnionych statystyk.</p>}
    </>
  );
}

export default function OwnerReport({ data, isDemo }: {
  data: OwnerReportData | null;
  isDemo: boolean;
}) {
  return (
    <PortalSection id="owner-report" title="Raport właściciela" icon="report">
      {isDemo && (
        <p className={styles.empty}>Wszystkie liczby, daty, opinie, statusy i aktualizacje w raporcie są fikcyjnymi danymi demonstracyjnymi.</p>
      )}
      {!data && <p className={styles.empty}>Dane raportu są obecnie niedostępne.</p>}

      <PortalSection id="owner-statistics" title="Statystyki" icon="statistics" nested>
        <ReportStatistics statistics={data?.statistics ?? null} />
      </PortalSection>

      <PortalSection id="owner-viewings" title="Prezentacje" icon="viewings" nested>
        {data?.viewings.length ? (
          <ul className={styles.entries} role="list">
            {data.viewings.map(({ date, status, feedback }, index) => (
              <li key={`${date}-${index}`}>
                <div className={styles.viewingHeader}>
                  <ReportDate date={date} />
                  <span className={styles.status}>{status}</span>
                </div>
                {feedback && <p className={styles.entryText}>{feedback}</p>}
              </li>
            ))}
          </ul>
        ) : <p className={styles.empty}>Brak udostępnionych prezentacji.</p>}
      </PortalSection>

      <PortalSection id="owner-updates" title="Aktualizacje" icon="updates" nested>
        {data?.updates.length ? (
          <ul className={styles.entries} role="list">
            {data.updates.map(({ date, message }, index) => (
              <li key={`${date}-${index}`}>
                <ReportDate date={date} />
                <p className={styles.entryText}>{message}</p>
              </li>
            ))}
          </ul>
        ) : <p className={styles.empty}>Brak udostępnionych aktualizacji.</p>}
      </PortalSection>
    </PortalSection>
  );
}
