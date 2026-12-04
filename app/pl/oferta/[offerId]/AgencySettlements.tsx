import { formatRentalPrice } from "../../../../lib/rental-services";
import { readAgencySettlements, type AgencySettlement } from "../../../../lib/agency-settlements";
import styles from "./rental-portal.module.css";

const dateFormat = new Intl.DateTimeFormat("pl-PL", { dateStyle: "medium", timeZone: "Europe/Warsaw" });
const statusLabels = {
  pending: "Oczekuje na płatność",
  paid: "Opłacono",
  overdue: "Termin płatności minął",
} as const;

function SettlementDate({ value }: { value: string }) {
  return <time dateTime={value}>{dateFormat.format(new Date(value))}</time>;
}

function SettlementEntry({ record }: { record: AgencySettlement }) {
  const { description, amountGrosz, dueOn, status, receivedOn, installment, agreementId, note,
    recipient, bankAccount, transferReference } = record;
  const tone = status === "paid" ? "positive" : status === "overdue" ? "due" : undefined;

  return (
    <li className={styles.entry}>
      <div className={styles.entryHeader}>
        <h4>{description}</h4>
        <span className={styles.amount}>{formatRentalPrice(amountGrosz)}</span>
      </div>
      <dl className={styles.settlementDetails}>
        <div><dt>Termin płatności</dt><dd><SettlementDate value={dueOn} /></dd></div>
        {receivedOn && <div><dt>Data wpływu</dt><dd><SettlementDate value={receivedOn} /></dd></div>}
        {installment && <div><dt>Rata</dt><dd>{installment}</dd></div>}
        {agreementId && <div><dt>Umowa z agencją</dt><dd>{agreementId}</dd></div>}
      </dl>
      <span className={styles.badge} data-tone={tone}>{statusLabels[status]}</span>
      {note && <p className={styles.multiline}>{note}</p>}
      {(recipient || bankAccount || transferReference) && (
        <dl className={styles.facts}>
          {recipient && <div><dt>Odbiorca</dt><dd>{recipient}</dd></div>}
          {bankAccount && <div><dt>Numer rachunku bankowego</dt><dd>{bankAccount}</dd></div>}
          {transferReference && <div><dt>Tytuł przelewu</dt><dd>{transferReference}</dd></div>}
        </dl>
      )}
    </li>
  );
}

export default async function AgencySettlements({ offerId }: { offerId: string }) {
  const data = await readAgencySettlements(offerId);
  if (data.kind === "unauthorized") return null;

  return (
    <section id="owner-agency-settlements" className={styles.card} aria-labelledby="agency-settlements-title">
      <h3 id="agency-settlements-title">Rozliczenia z agencją</h3>
      <p className={styles.intro}>Harmonogram płatności i rozliczenia za usługi SERPAKOWSKI Nieruchomości.</p>
      {data.kind === "unavailable" ? (
        <p role="status">Rozliczenia są obecnie niedostępne.</p>
      ) : data.kind === "ready" && data.records.length > 0 ? (
        <>
          <dl className={styles.summary}>
            <div><dt>Łączna kwota do rozliczenia</dt><dd>{formatRentalPrice(data.summary.totalGrosz)}</dd></div>
            <div><dt>Wpłaty otrzymane</dt><dd>{formatRentalPrice(data.summary.receivedGrosz)}</dd></div>
            <div><dt>Pozostało do zapłaty</dt><dd>{formatRentalPrice(data.summary.remainingGrosz)}</dd></div>
            <div>
              <dt>Najbliższa płatność</dt>
              <dd>{data.summary.upcoming ? (
                <><SettlementDate value={data.summary.upcoming.dueOn} /> · {formatRentalPrice(data.summary.upcoming.amountGrosz)}</>
              ) : "Brak"}</dd>
            </div>
          </dl>
          <p className={styles.muted}>Wpłaty potwierdza zespół SERPAKOWSKI na podstawie rozliczeń agencji.</p>
          <ul className={styles.list}>
            {data.records.map((record) => <SettlementEntry key={record.id} record={record} />)}
          </ul>
        </>
      ) : <p className={styles.muted}>Brak rozliczeń do wyświetlenia.</p>}
    </section>
  );
}
