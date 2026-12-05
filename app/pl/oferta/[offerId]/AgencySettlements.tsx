import { groupAgencySettlements, type AgencyInstallment } from "../../../../lib/agency-settlement-groups";
import {
  readAgencySettlements, summarizeAgencySettlements, type AgencySettlement,
} from "../../../../lib/agency-settlements";
import { formatRentalPrice } from "../../../../lib/rental-services";
import PortalSection from "./PortalSection";
import styles from "./agency-settlements.module.css";
import portalStyles from "./rental-portal.module.css";

const dateFormat = new Intl.DateTimeFormat("pl-PL", { dateStyle: "short", timeZone: "Europe/Warsaw" });
const installmentPlural = new Intl.PluralRules("pl-PL");
const statusLabels = {
  pending: "Oczekuje na płatność",
  paid: "Opłacono",
  overdue: "Termin płatności minął",
} as const;
const installmentLabels: Partial<Record<Intl.LDMLPluralRule, string>> = { one: "rata", few: "raty" };

type SettlementSummary = ReturnType<typeof summarizeAgencySettlements>;

function SettlementDate({ value }: { value: string }) {
  return <time dateTime={value}>{dateFormat.format(new Date(value))}</time>;
}

function SettlementStatus({ status }: { status: AgencySettlement["status"] }) {
  const tone = status === "paid" ? "positive" : status === "overdue" ? "due" : undefined;
  return <span className={portalStyles.badge} data-tone={tone}>{statusLabels[status]}</span>;
}

function SettlementDetailsToggle() {
  return (
    <summary className={styles.toggle}>
      <span className={styles.showLabel}>Zobacz szczegóły</span>
      <span className={styles.hideLabel}>Ukryj szczegóły</span>
    </summary>
  );
}

function SettlementInstructions({ record }: { record: AgencySettlement }) {
  const { note, recipient, bankAccount, transferReference } = record;
  return (
    <>
      {note && <p className={portalStyles.multiline}>{note}</p>}
      {(recipient || bankAccount || transferReference) && (
        <dl className={styles.instructions}>
          {recipient && <div><dt>Odbiorca</dt><dd>{recipient}</dd></div>}
          {bankAccount && <div><dt>Numer rachunku bankowego</dt><dd>{bankAccount}</dd></div>}
          {transferReference && <div><dt>Tytuł przelewu</dt><dd>{transferReference}</dd></div>}
        </dl>
      )}
    </>
  );
}

function IndividualSettlement({ record }: { record: AgencySettlement }) {
  const { description, amountGrosz, dueOn, status, receivedOn, installment, agreementId, note,
    recipient, bankAccount, transferReference } = record;
  const hasDetails = receivedOn || installment || agreementId || note || recipient || bankAccount || transferReference;

  return (
    <li className={portalStyles.entry}>
      <div className={portalStyles.entryHeader}>
        <h4>{description}</h4>
        <span className={portalStyles.amount}>{formatRentalPrice(amountGrosz)}</span>
      </div>
      <div className={styles.individualStatus}>
        <p>Termin płatności <SettlementDate value={dueOn} /></p>
        <SettlementStatus status={status} />
      </div>
      {hasDetails && (
        <details>
          <SettlementDetailsToggle />
          <div className={styles.paymentDetails}>
            {(receivedOn || installment || agreementId) && (
              <dl className={styles.instructions}>
                {receivedOn && <div><dt>Data wpływu</dt><dd><SettlementDate value={receivedOn} /></dd></div>}
                {installment && <div><dt>Rata</dt><dd>{installment}</dd></div>}
                {agreementId && <div><dt>Umowa z agencją</dt><dd>{agreementId}</dd></div>}
              </dl>
            )}
            <SettlementInstructions record={record} />
          </div>
        </details>
      )}
    </li>
  );
}

function SettlementTotals({ summary, aggregate = false }: { summary: SettlementSummary; aggregate?: boolean }) {
  return (
    <dl className={styles.totals}>
      <div><dt>{aggregate ? "Łączna kwota do rozliczenia" : "Łączna kwota"}</dt><dd>{formatRentalPrice(summary.totalGrosz)}</dd></div>
      <div><dt>{aggregate ? "Wpłaty otrzymane" : "Opłacono"}</dt><dd>{formatRentalPrice(summary.receivedGrosz)}</dd></div>
      <div><dt>Pozostało do zapłaty</dt><dd>{formatRentalPrice(summary.remainingGrosz)}</dd></div>
    </dl>
  );
}

function InstallmentProgress({ records, upcoming }: { records: AgencyInstallment[]; upcoming?: AgencySettlement }) {
  return (
    <ol className={styles.progress} role="list" aria-label="Postęp spłaty rat" tabIndex={records.length > 12 ? 0 : undefined}>
      {records.map((record) => {
        const state = record === upcoming ? "next" : record.status;
        const label = `Rata ${record.installment}: ${statusLabels[record.status]}${state === "next" ? " (najbliższa rata)" : ""}`;
        return (
          <li key={record.id} className={styles.step} data-state={state} title={label}>
            <span className={styles.marker} aria-hidden="true">{record.status === "paid" && "✓"}</span>
            <span className={styles.visuallyHidden}>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}

function InstallmentSchedule({ records }: { records: AgencyInstallment[] }) {
  return (
    <table className={styles.schedule} role="table" aria-label="Harmonogram rat">
      <thead role="rowgroup">
        <tr role="row">
          <th role="columnheader" scope="col">Rata</th>
          <th role="columnheader" scope="col">Opis płatności</th>
          <th role="columnheader" scope="col">Termin płatności</th>
          <th role="columnheader" scope="col">Kwota</th>
          <th role="columnheader" scope="col">Status</th>
          <th role="columnheader" scope="col">Data wpływu</th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        {records.map((record) => (
          <tr role="row" key={record.id}>
            <td role="cell"><span className={styles.mobileLabel}>Rata</span>{record.installment}</td>
            <td role="cell" className={styles.description}>
              <p>{record.description}</p>
              <SettlementInstructions record={record} />
            </td>
            <td role="cell"><span className={styles.mobileLabel}>Termin płatności</span><SettlementDate value={record.dueOn} /></td>
            <td role="cell"><span className={styles.mobileLabel}>Kwota</span>{formatRentalPrice(record.amountGrosz)}</td>
            <td role="cell"><span className={styles.mobileLabel}>Status</span><SettlementStatus status={record.status} /></td>
            <td role="cell">
              <span className={styles.mobileLabel}>Data wpływu</span>
              {record.receivedOn ? <SettlementDate value={record.receivedOn} /> : "—"}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function InstallmentSettlement({ title, records }: { title: string; records: AgencyInstallment[] }) {
  const summary = summarizeAgencySettlements(records);
  const schedule = records.slice().sort((left, right) => parseInt(left.installment, 10) - parseInt(right.installment, 10));
  const count = records.length;
  const { amountGrosz, agreementId } = records[0];
  const equalAmounts = records.every((record) => record.amountGrosz === amountGrosz);

  return (
    <li className={portalStyles.entry}>
      <div>
        <h4>{title}</h4>
        <p className={portalStyles.muted}>
          {count} {installmentLabels[installmentPlural.select(count)] ?? "rat"}{equalAmounts ? ` po ${formatRentalPrice(amountGrosz)}` : ""}
        </p>
      </div>
      <SettlementTotals summary={summary} />
      <InstallmentProgress records={schedule} upcoming={summary.upcoming} />
      <details>
        <SettlementDetailsToggle />
        <div className={styles.paymentDetails}>
          <dl className={styles.instructions}><div><dt>Umowa z agencją</dt><dd>{agreementId}</dd></div></dl>
          <InstallmentSchedule records={schedule} />
        </div>
      </details>
    </li>
  );
}

export default async function AgencySettlements({ offerId }: { offerId: string }) {
  const data = await readAgencySettlements(offerId);
  if (data.kind === "unauthorized") return null;
  const entries = data.kind === "ready" ? groupAgencySettlements(data.records) : [];
  const nextInstallment = data.kind === "ready" ? data.records.find(({ status, installment }) => status === "pending" && installment) : undefined;

  return (
    <PortalSection id="owner-agency-settlements" title="Rozliczenia z agencją" icon="settlement"
      summary={nextInstallment && <>Następna rata: <SettlementDate value={nextInstallment.dueOn} /> · {formatRentalPrice(nextInstallment.amountGrosz)}</>}>
      <p className={portalStyles.intro}>Harmonogram płatności i rozliczenia za usługi SERPAKOWSKI Nieruchomości.</p>
      {data.kind === "unavailable" ? (
        <p role="status">Rozliczenia są obecnie niedostępne.</p>
      ) : data.kind === "ready" && entries.length > 0 ? (
        <>
          {(entries.length > 1 || entries[0].kind !== "group") && <SettlementTotals summary={data.summary} aggregate />}
          {data.summary.upcoming && (
            <dl className={styles.nextPayment}>
              <div>
                <dt>Następna płatność</dt>
                <dd><SettlementDate value={data.summary.upcoming.dueOn} /> <span>{formatRentalPrice(data.summary.upcoming.amountGrosz)}</span></dd>
              </div>
            </dl>
          )}
          <ul className={styles.entries}>
            {entries.map((entry) => entry.kind === "group" ? (
              <InstallmentSettlement key={entry.records[0].id} title={entry.title} records={entry.records} />
            ) : <IndividualSettlement key={entry.record.id} record={entry.record} />)}
          </ul>
          <p className={portalStyles.muted}>Wpłaty potwierdza zespół SERPAKOWSKI na podstawie rozliczeń agencji.</p>
        </>
      ) : <p className={portalStyles.muted}>Brak rozliczeń do wyświetlenia.</p>}
    </PortalSection>
  );
}
