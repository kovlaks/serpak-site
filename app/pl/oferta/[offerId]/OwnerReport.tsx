import { ownerReportStages, type OwnerReportData } from "../../../../lib/owner-report-schema";
import styles from "./owner-area.module.css";

const metrics = [
  { key: "olxViews", label: "Wyświetlenia na OLX" },
  { key: "otodomViews", label: "Wyświetlenia na Otodom" },
  { key: "inquiries", label: "Zapytania" },
  { key: "scheduledViewings", label: "Umówione prezentacje" },
  { key: "completedViewings", label: "Odbyte prezentacje" },
] as const;

const stageStatus = {
  done: "Zakończono",
  current: "W toku",
  pending: "Przed rozpoczęciem",
};

const numberFormat = new Intl.NumberFormat("pl-PL");
const dateFormat = new Intl.DateTimeFormat("pl-PL", { dateStyle: "long", timeZone: "UTC" });

function ReportDate({ date }: { date: string }) {
  return <time dateTime={date}>{dateFormat.format(new Date(date))}</time>;
}

function ReportStatistics({ statistics }: { statistics: OwnerReportData["statistics"] }) {
  if (!statistics) return <p className={styles.empty}>Brak udostępnionych statystyk.</p>;

  return (
    <>
      <dl className={styles.statistics}>
        {metrics.map(({ key, label }) => {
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
      <p className={styles.statisticsNote}>
        Agencja uzupełnia statystyki ręcznie.
        {statistics.updatedAt && <> Ostatnia aktualizacja statystyk <ReportDate date={statistics.updatedAt} />.</>}
      </p>
    </>
  );
}

function ReportProgress({ progress }: { progress: OwnerReportData["progress"] }) {
  if (progress.length === 0) return <p className={styles.empty}>Brak udostępnionych informacji o postępie.</p>;

  return (
    <ol className={styles.stages} role="list">
      {ownerReportStages.map(({ id, label }) => {
        const stage = progress.find(({ stageId }) => stageId === id);
        if (!stage) return null;

        return (
          <li key={id} data-state={stage.state} aria-current={stage.state === "current" ? "step" : undefined}>
            <div className={styles.stageHeader}>
              <span>{label}</span>
              <span className={styles.status}>{stageStatus[stage.state]}</span>
            </div>
            {stage.note && <p className={styles.entryText}>{stage.note}</p>}
          </li>
        );
      })}
    </ol>
  );
}

export default function OwnerReport({ data, isDemo, driveFolderUrl, includeDocuments = true }: {
  data: OwnerReportData | null;
  isDemo: boolean;
  driveFolderUrl: string | undefined;
  includeDocuments?: boolean;
}) {
  return (
    <div className={styles.report}>
      <header className={styles.reportHeader}>
        <h3>{isDemo ? "Raport demonstracyjny" : "Raport właściciela"}</h3>
        {isDemo && (
          <p>Wszystkie liczby, daty, opinie, statusy i aktualizacje w raporcie są fikcyjnymi danymi demonstracyjnymi.</p>
        )}
        {!data && <p>Dane raportu są obecnie niedostępne.</p>}
      </header>

      {data && (
        <>
          <section aria-labelledby="owner-statistics">
            <h4 id="owner-statistics">Statystyki</h4>
            <ReportStatistics statistics={data.statistics} />
          </section>

          <div className={styles.reportColumns}>
            <section aria-labelledby="owner-viewings">
              <h4 id="owner-viewings">Prezentacje</h4>
              {data.viewings.length > 0 ? (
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
            </section>

            <section aria-labelledby="owner-progress">
              <h4 id="owner-progress">Postęp wynajmu</h4>
              <ReportProgress progress={data.progress} />
            </section>
          </div>

          <section aria-labelledby="owner-updates">
            <h4 id="owner-updates">Aktualizacje</h4>
            {data.updates.length > 0 ? (
              <ul className={styles.entries} role="list">
                {data.updates.map(({ date, message }, index) => (
                  <li key={`${date}-${index}`}>
                    <ReportDate date={date} />
                    <p className={styles.entryText}>{message}</p>
                  </li>
                ))}
              </ul>
            ) : <p className={styles.empty}>Brak udostępnionych aktualizacji.</p>}
          </section>
        </>
      )}

      {includeDocuments && <section aria-labelledby="owner-documents">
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
      </section>}
    </div>
  );
}
