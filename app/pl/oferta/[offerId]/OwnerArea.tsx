import styles from "./owner-area.module.css";

const demoReport = {
  statistics: [
    { label: "Wyświetlenia ogłoszenia", value: 128 },
    { label: "Zapytania", value: 9 },
    { label: "Umówione prezentacje", value: 3 },
    { label: "Odbyte prezentacje", value: 2 },
  ],
  viewings: [
    {
      date: "2026-10-12",
      label: "12 października 2026",
      status: "Odbyta",
      feedback: "Osoba oglądająca poprosiła o więcej informacji o warunkach najmu.",
    },
    {
      date: "2026-10-14",
      label: "14 października 2026",
      status: "Odbyta",
      feedback: "Osoba oglądająca potrzebowała czasu na podjęcie decyzji.",
    },
    {
      date: "2026-10-16",
      label: "16 października 2026",
      status: "Zaplanowana",
      feedback: "Opinia po prezentacji.",
    },
  ],
  stages: [
    { label: "Przygotowanie", state: "done", status: "Zakończone" },
    { label: "Publikacja", state: "done", status: "Zakończona" },
    { label: "Marketing", state: "done", status: "Zakończony" },
    { label: "Prezentacje", state: "current", status: "W toku" },
    { label: "Wybór najemcy", state: "pending", status: "Przed rozpoczęciem" },
    { label: "Podpisanie umowy", state: "pending", status: "Przed rozpoczęciem" },
    { label: "Przekazanie nieruchomości", state: "pending", status: "Przed rozpoczęciem" },
  ],
  documents: [
    "Umowa pośrednictwa",
    "Umowa najmu",
    "Protokół zdawczo-odbiorczy",
    "Faktury i rozliczenia",
  ],
};

export default function OwnerArea() {
  return (
    <section id="strefa-wlasciciela" aria-labelledby="owner-title" className={styles.ownerArea}>
      <div className={styles.access}>
        <div>
          <h2 id="owner-title">Strefa właściciela</h2>
          <p id="owner-pin-notice">
            Logowanie dla właścicieli nie jest jeszcze dostępne. Pole PIN pokazuje wygląd
            przyszłego logowania.
          </p>
        </div>
        <form aria-label="Podgląd logowania" aria-describedby="owner-pin-notice">
          <fieldset className={styles.pin} disabled>
            <legend>Kod PIN (6 cyfr)</legend>
            <div className={styles.digits}>
              {[1, 2, 3, 4, 5, 6].map((digit) => (
                <input
                  key={digit}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  placeholder="·"
                  aria-label={`Cyfra ${digit}`}
                />
              ))}
            </div>
          </fieldset>
        </form>
      </div>

      <details className={styles.demo}>
        <summary>Zobacz przykładowy raport</summary>
        <div className={styles.report}>
          <header className={styles.reportHeader}>
            <h3>Publiczny raport demonstracyjny</h3>
            <p>
              Wszystkie liczby, daty, opinie, statusy i pozycje dokumentów w raporcie są
              fikcyjnymi danymi demonstracyjnymi.
            </p>
          </header>

          <section aria-labelledby="owner-demo-statistics">
            <h4 id="owner-demo-statistics">Statystyki</h4>
            <dl className={styles.statistics}>
              {demoReport.statistics.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className={styles.reportColumns}>
            <section aria-labelledby="owner-demo-viewings">
              <h4 id="owner-demo-viewings">Prezentacje</h4>
              <ul className={styles.viewings} role="list">
                {demoReport.viewings.map(({ date, label, status, feedback }) => (
                  <li key={date}>
                    <div className={styles.viewingHeader}>
                      <time dateTime={date}>{label}</time>
                      <span className={styles.status}>{status}</span>
                    </div>
                    <p>{feedback}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="owner-demo-progress">
              <h4 id="owner-demo-progress">Postęp wynajmu</h4>
              <ol className={styles.stages} role="list">
                {demoReport.stages.map(({ label, state, status }) => (
                  <li key={label} data-state={state} aria-current={state === "current" ? "step" : undefined}>
                    <span>{label}</span>
                    <span className={styles.status}>{status}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <section aria-labelledby="owner-demo-documents">
            <h4 id="owner-demo-documents">Dokumenty</h4>
            <ul className={styles.documents} role="list">
              {demoReport.documents.map((document) => (
                <li key={document}>{document}</li>
              ))}
            </ul>
          </section>
        </div>
      </details>
    </section>
  );
}
