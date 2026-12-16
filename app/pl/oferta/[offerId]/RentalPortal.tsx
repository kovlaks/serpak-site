import { randomUUID } from "node:crypto";
import type { CSSProperties, ReactNode } from "react";
import type { OwnerDocumentLink } from "../../../../lib/owner-document-links";
import { readRentalData, rentalToday, type RentalTenancy } from "../../../../lib/rental-data";
import { formatRentalPrice, getRentalServices, type RentalRole, type RentalService } from "../../../../lib/rental-services";
import { availableAmount, missingStatement } from "../../../../lib/rental-ledger";
import { billingPeriod, isVariableCategory, transferTitle, variableCategories } from "../../../../lib/rental-payments";
import OwnerPortalTabs from "./OwnerPortalTabs";
import PaymentDashboard, { TransferTitle } from "./PaymentDashboard";
import dashboard from "./payment-dashboard.module.css";
import { PaymentAmountForm, PaymentEditor } from "./PaymentForms";
import PortalSection from "./PortalSection";
import { RentalMutation, RepairForm, ServiceInquiryForm, ServiceInquiryProvider, ServiceShortcut } from "./RentalForms";
import { updateRental, type RentalActionState } from "./rental-actions";
import formStyles from "./property-inquiry-form.module.css";
import styles from "./rental-portal.module.css";

type RentalData = Awaited<ReturnType<typeof readRentalData>>;
type ActionProps = {
  action: (previousState: RentalActionState, fields: FormData) => Promise<RentalActionState>;
  tenancyId: string;
};

const dateFormat = new Intl.DateTimeFormat("pl-PL", { dateStyle: "medium", timeZone: "Europe/Warsaw" });
const summaryDateFormat = new Intl.DateTimeFormat("pl-PL", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Europe/Warsaw" });
const timestampFormat = new Intl.DateTimeFormat("pl-PL", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Warsaw" });
const dayMs = 86_400_000;
const tenancyStatusLabels = { active: "Aktywny" } as const;

function RentalDate({ value, compact = false }: { value: string; compact?: boolean }) {
  const formatter = compact ? summaryDateFormat : value.length === 10 ? dateFormat : timestampFormat;
  return <time dateTime={value}>{formatter.format(new Date(value))}</time>;
}

function RentalDetails({ id, tenancy }: { id: string; tenancy: RentalTenancy }) {
  const { propertyId, status, startsOn, endsOn, rentGrosz, adminFeeGrosz, depositGrosz, paymentDeadline, paymentInstructions } = tenancy;
  return (
    <PortalSection id={id} title="Informacje o najmie" icon="details"
      summary={rentGrosz !== undefined && <>Czynsz: {formatRentalPrice(rentGrosz)} miesięcznie</>}>
      <dl className={styles.facts}>
        <div><dt>Numer nieruchomości</dt><dd>{propertyId}</dd></div>
        <div><dt>Status najmu</dt><dd>{tenancyStatusLabels[status]}</dd></div>
        {startsOn && <div><dt>Początek najmu</dt><dd><RentalDate value={startsOn} /></dd></div>}
        {endsOn && <div><dt>Koniec najmu</dt><dd><RentalDate value={endsOn} /></dd></div>}
        {rentGrosz !== undefined && <div><dt>Czynsz najmu</dt><dd>{formatRentalPrice(rentGrosz)}</dd></div>}
        {adminFeeGrosz !== undefined && <div><dt>Opłaty administracyjne</dt><dd>{formatRentalPrice(adminFeeGrosz)}</dd></div>}
        {depositGrosz !== undefined && <div><dt>Kaucja</dt><dd>{formatRentalPrice(depositGrosz)}</dd></div>}
        {paymentDeadline && <div><dt>Termin płatności</dt><dd>{paymentDeadline}</dd></div>}
      </dl>
      {paymentInstructions && (
        <div>
          <h4>Instrukcje dotyczące płatności</h4>
          <p className={styles.multiline}>{paymentInstructions}</p>
        </div>
      )}
    </PortalSection>
  );
}

function RentalContacts({ id, role, contacts }: { id: string; role: RentalRole; contacts: RentalData["contacts"] }) {
  return (
    <PortalSection id={id} title={role === "owner" ? "Dane najemców" : "Dane właściciela"} icon="contacts">
      {contacts.length ? (
        <dl className={styles.facts}>
          {contacts.map(({ name, phone, email }, index) => (
            <div key={`${name}-${phone}-${index}`}>
              <dt>Imię i nazwisko</dt><dd>{name}</dd>
              <dt>Numer telefonu</dt><dd><a className={styles.phone} href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a></dd>
              {email && (
                <>
                  <dt>Adres e-mail</dt>
                  <dd><a className={styles.referenceLink} href={`mailto:${email}`}>{email}</a></dd>
                </>
              )}
            </div>
          ))}
        </dl>
      ) : <p className={styles.muted}>Dane kontaktowe nie zostały udostępnione.</p>}
    </PortalSection>
  );
}

type Payment = RentalData["payments"][number];
type ScheduleProps = ActionProps & Pick<RentalTenancy, "paymentDay" | "startsOn" | "endsOn" | "utilitiesFrom"> & {
  role: RentalRole;
  today: string;
  enabled: boolean;
};

const changeLabels = {
  create: "Dodano pozycję",
  edit: "Skorygowano pozycję",
  cancel: "Anulowano pozycję",
  "clear-declaration": "Cofnięto deklarację",
  "clear-confirmation": "Cofnięto potwierdzenie",
};

function isCharge(payment: Payment) {
  return !payment.cancelled && payment.variable?.kind !== "credit";
}

function PaymentRow({ payment, role, today, enabled, paymentDay, startsOn, endsOn, utilitiesFrom, ...form }:
  ScheduleProps & { payment: Payment }) {
  const { id, description, category, dueOn, amountGrosz, declaredGrosz, confirmedGrosz, pendingGrosz,
    variable, cancelled, version, transactions, changes } = payment;
  const owner = role === "owner";
  const intent = owner ? "confirm-payment" : "declare-payment";
  const credit = variable?.kind === "credit";
  const remaining = amountGrosz - confirmedGrosz;
  const state = remaining === 0 ? "paid" : confirmedGrosz ? "partial" : pendingGrosz ? "pending" : "unpaid";
  const maxGrosz = availableAmount(payment, !owner);
  const title = variable && isVariableCategory(category)
    ? transferTitle(category, variable.periodFrom, variable.periodTo, variable.kind)
    : category === "rent" ? `CZYNSZ NAJMU ZA ${billingPeriod(dueOn.slice(0, 7), "")}` : "";
  const label = category === "rent" ? "Czynsz najmu" : category === "administrative" ? variableCategories.administrative : description;
  return (
    <li className={dashboard.row}>
      <details>
        <summary>
          <span className={dashboard.name}>
            {category === "deposit" && (
              <span className={dashboard.circle} data-state={state} aria-hidden="true"
                style={remaining > 0 ? {
                  "--confirmed": `${100 * confirmedGrosz / amountGrosz}%`,
                  "--covered": `${100 * (confirmedGrosz + pendingGrosz) / amountGrosz}%`,
                } as CSSProperties : undefined}>
                {state === "paid" && <svg viewBox="0 0 16 16"><path d="m3 8 3 3 7-7" /></svg>}
              </span>
            )}
            {variable?.kind === "supplement" ? "Dopłata · " : ""}{label}
          </span>
          <span className={styles.amount}>
            <span className="sr-only">{credit ? "Nadpłata" : "Należność"}: </span>{formatRentalPrice(amountGrosz)}
          </span>
          <span className={dashboard.due}>
            <span className="sr-only">{credit ? "Data rozliczenia" : "Termin płatności"}: </span>
            <RentalDate value={dueOn} compact />
          </span>
          <span className={dashboard.status}>
            {cancelled || credit ? <span className={styles.badge}>{cancelled ? "Anulowano" : "Nadpłata"}</span> : (
              <>
                {state === "paid" && <span className={styles.badge} data-tone="positive">Opłacono</span>}
                {state === "unpaid" && <span className={styles.badge}>Oczekuje na płatność</span>}
                {state === "partial" && <span className={styles.badge}>Częściowo opłacono</span>}
                {pendingGrosz > 0 && <span className={styles.badge} data-tone="due">Oczekuje na potwierdzenie</span>}
                {remaining > 0 && dueOn < today && <span className={styles.badge} data-tone="due">Termin płatności minął</span>}
              </>
            )}
          </span>
          <svg className={dashboard.arrow} viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
        </summary>
        <div className={dashboard.details}>
          {description !== label && <strong>{description}</strong>}
          {variable && <p>Okres rozliczeniowy: {billingPeriod(variable.periodFrom, variable.periodTo)}</p>}
          {variable?.reference && <p>Numer rozliczenia: {variable.reference}</p>}
          {!cancelled && variable?.documentUrl && (
            <a className={styles.referenceLink} href={variable.documentUrl} target="_blank" rel="noopener noreferrer">Dokument rozliczeniowy</a>
          )}
          {!cancelled && missingStatement(payment) && (
            <p className={styles.muted}>Dokument rozliczeniowy jest niedostępny. Skontaktuj się z agencją.</p>
          )}
          {!cancelled && credit && <p className={styles.muted}>Nadpłata do rozliczenia. Wpis nie oznacza zwrotu pieniędzy ani potrącenia z innych należności.</p>}
          {isCharge(payment) && (
            <>
              <dl className={dashboard.figures}>
                <div><dt>Zadeklarowano</dt><dd>{formatRentalPrice(declaredGrosz)}</dd></div>
                <div><dt>Potwierdzono</dt><dd>{formatRentalPrice(confirmedGrosz)}</dd></div>
                <div><dt>Pozostało do zapłaty</dt><dd>{formatRentalPrice(remaining)}</dd></div>
                {pendingGrosz > 0 && (
                  <>
                    <div><dt>Oczekuje na potwierdzenie</dt><dd>{formatRentalPrice(pendingGrosz)}</dd></div>
                    {!owner && <div><dt>Do przelania</dt><dd>{formatRentalPrice(availableAmount(payment, true))}</dd></div>}
                  </>
                )}
              </dl>
              {title && <TransferTitle key={title} title={title} />}
              {transactions.length > 0 && (
                <div>
                  <h5>Historia wpłat</h5>
                  {transactions.map((entry, index) => (
                    <p className={styles.muted} key={index}>
                      {entry.action === "declare" ? "Deklaracja najemcy" : "Potwierdzenie właściciela"} · {formatRentalPrice(entry.amountGrosz)} · <RentalDate value={entry.at} />
                    </p>
                  ))}
                </div>
              )}
              {enabled ? maxGrosz > 0 && (owner || !missingStatement(payment)) && (
                <PaymentAmountForm key={version} {...form} initialSubmissionId={randomUUID()} intent={intent}
                  recordId={id} version={version} maxGrosz={maxGrosz} />
              ) : !(owner ? confirmedGrosz : declaredGrosz) && (
                <RentalMutation {...form} recordId={id} initialSubmissionId={randomUUID()} intent={intent}>
                  {owner ? "Potwierdź otrzymanie wpłaty" : "Oznacz płatność jako wysłaną"}
                </RentalMutation>
              )}
            </>
          )}
          {changes.length > 0 && (
            <div>
              <h5>Historia zmian</h5>
              {changes.map((change, index) => (
                <p className={styles.muted} key={index}>
                  {changeLabels[change.action]}{change.amountGrosz !== undefined && ` · ${formatRentalPrice(change.amountGrosz)}`} · <RentalDate value={change.at} />
                </p>
              ))}
            </div>
          )}
          {owner && enabled && variable && !payment.hasTransactions && !cancelled && (
            <PaymentEditor key={version} {...form} {...{ today, startsOn, endsOn, utilitiesFrom, paymentDay }}
              initialSubmissionId={randomUUID()} payment={payment} />
          )}
        </div>
      </details>
    </li>
  );
}

function RentalPayments({ id, payments, totalConfirmedGrosz, depositGrosz, ...schedule }: ScheduleProps & {
  id: string;
  payments: Payment[];
  totalConfirmedGrosz: number;
  depositGrosz?: number;
}) {
  const { today, startsOn, endsOn, role, enabled, ...form } = schedule;
  const charges = payments.filter(isCharge);
  const receiptCount = charges.reduce((count, { transactions }) =>
    count + transactions.filter((entry) => entry.action === "confirm").length, 0);
  const upcoming = charges.find(({ dueOn, amountGrosz, confirmedGrosz }) => dueOn >= today && confirmedGrosz < amountGrosz);
  const overdue = charges.reduce((sum, item) => item.dueOn < today ? sum + item.amountGrosz - item.confirmedGrosz : sum, 0);
  const deposits = payments.filter((item) => item.category === "deposit");
  const required = depositGrosz ?? deposits.reduce((sum, item) => sum + item.amountGrosz, 0);
  const received = deposits.reduce((sum, item) => sum + item.confirmedGrosz, 0);
  const renderRow = (payment: Payment) => <PaymentRow key={payment.id} payment={payment} {...schedule} />;

  const byMonth = new Map<string, Payment[]>();
  for (const payment of payments) {
    if (payment.category === "deposit") continue;
    const month = payment.dueOn.slice(0, 7);
    const group = byMonth.get(month) ?? [];
    group.push(payment);
    byMonth.set(month, group);
  }
  const months = Array.from(byMonth, ([month, group]) => {
    const billed = group.filter(isCharge);
    return {
      month,
      amount: billed.reduce((sum, item) => sum + item.amountGrosz, 0),
      confirmed: billed.reduce((sum, item) => sum + item.confirmedGrosz, 0),
      pending: billed.reduce((sum, item) => sum + item.pendingGrosz, 0),
      rows: group.map((item) => ({ id: item.id, category: item.category, charge: isCharge(item), content: renderRow(item) })),
    };
  });
  const dates = [startsOn, endsOn, payments[0]?.dueOn, payments.at(-1)?.dueOn].filter((d): d is string => !!d);
  if (!dates.length || (!!startsOn !== !!endsOn)) dates.push(today);
  dates.sort();

  return (
    <PortalSection id={id} title="Harmonogram płatności" icon="payments"
      summary={upcoming && <>Następna płatność: <RentalDate value={upcoming.dueOn} compact /> · {formatRentalPrice(upcoming.amountGrosz - upcoming.confirmedGrosz)}</>}>
      <PaymentDashboard today={today} first={dates[0].slice(0, 7)} last={dates[dates.length - 1].slice(0, 7)} months={months}
        editor={role === "owner" && enabled ? { ...form, today, startsOn, endsOn, initialSubmissionId: randomUUID() } : undefined}
        overview={
          <dl className={dashboard.totals}>
            <div><dt>Wpłaty potwierdzone</dt><dd>{receiptCount} · {formatRentalPrice(totalConfirmedGrosz)}</dd></div>
            <div><dt>Zaległości</dt><dd data-overdue={overdue > 0}>{formatRentalPrice(overdue)}</dd></div>
          </dl>
        }
        deposit={deposits.length || required ? (
          <section aria-label="Kaucja" className={dashboard.deposit}>
            <div className={dashboard.depositHeader}>
              <h4>Kaucja</h4>
              <dl className={dashboard.breakdown}>
                <div><dt>Wymagana kaucja</dt><dd>{formatRentalPrice(required)}</dd></div>
                <div><dt>Potwierdzono</dt><dd>{formatRentalPrice(received)}</dd></div>
              </dl>
              {received >= required && deposits.every((payment) => payment.confirmedGrosz === payment.amountGrosz) &&
                <span className={styles.badge} data-tone="positive">Kaucja wpłacona w całości</span>}
            </div>
            {deposits.length ? <ol>{deposits.map(renderRow)}</ol> : <p className={styles.muted}>Brak harmonogramu rat.</p>}
          </section>
        ) : null}
      />
      <p className={styles.muted}>
        {payments.length ? "Przelewy odbywają się poza Strefą najmu. Saldo zmienia się po potwierdzeniu wpływu przez właściciela."
          : "Harmonogram płatności nie został jeszcze udostępniony."}
        {enabled && " Każdy przelew wymaga osobnego zgłoszenia. Wspólny dostęp najemców nie pozwala ustalić, kto wysłał zgłoszenie."}
      </p>
    </PortalSection>
  );
}

function RentalRenewal({ id, role, renewal, endsOn, today, renewalService, ...form }: ActionProps & {
  id: string;
  role: RentalRole;
  renewal: RentalData["renewal"];
  endsOn?: string;
  today: string;
  renewalService?: RentalService;
}) {
  const daysUntilEnd = endsOn ? (Date.parse(endsOn) - Date.parse(today)) / dayMs : Infinity;
  const highlighted = daysUntilEnd >= 0 && daysUntilEnd <= 90;
  return (
    <PortalSection id={id} title="Przedłużenie najmu" icon="renewal" highlighted={highlighted}
      summary={endsOn && <>Koniec najmu: <RentalDate value={endsOn} compact /></>}>
      {endsOn ? <p>Koniec najmu <strong><RentalDate value={endsOn} /></strong>.</p>
        : <p className={styles.muted}>Termin zakończenia najmu nie został udostępniony.</p>}
      {role === "tenant" ? (
        <>
          {renewal.interested ? (
            <p className={styles.callout} role="status">Twoje zainteresowanie przedłużeniem najmu zostało przekazane właścicielowi.</p>
          ) : <p>Czy chcesz przedłużyć najem mieszkania?</p>}
          {renewal.reportedAt && <p className={styles.muted}>Zainteresowanie zgłoszone <RentalDate value={renewal.reportedAt} /></p>}
          {!renewal.interested && renewal.withdrawnAt && (
            <p className={styles.muted}>Zainteresowanie wycofane <RentalDate value={renewal.withdrawnAt} /></p>
          )}
          <RentalMutation key={renewal.interested ? "withdraw" : "declare"} {...form} initialSubmissionId={randomUUID()}
            intent={renewal.interested ? "withdraw-renewal" : "renew"}>
            {renewal.interested ? "Wycofaj zainteresowanie" : "Chcę przedłużyć najem"}
          </RentalMutation>
        </>
      ) : (
        <>
          {renewal.interested && (
            <div className={styles.callout} role="status">
              <p>Najemca zgłosił zainteresowanie przedłużeniem najmu.</p>
              {renewal.reportedAt && <p className={styles.muted}><RentalDate value={renewal.reportedAt} /></p>}
            </div>
          )}
          {renewalService && (
            <div>
              <h4>Przedłużenie umowy najmu</h4>
              <ServiceShortcut serviceId={renewalService.id}>Zapytaj o przedłużenie umowy</ServiceShortcut>
            </div>
          )}
        </>
      )}
      <p className={styles.muted}>Zgłoszenie zainteresowania przedłużeniem najmu nie stanowi zmiany ani przedłużenia umowy najmu.</p>
    </PortalSection>
  );
}

function RentalRepairs({ id, repairs, repairService, role, ...form }: ActionProps & {
  id: string;
  role: RentalRole;
  repairs: RentalData["repairs"];
  repairService?: RentalService;
}) {
  const openCount = repairs.filter(({ status }) => status === "open").length;
  return (
    <PortalSection id={id} title="Usterki i naprawy" icon="repairs" summary={`Otwarte zgłoszenia: ${openCount}`}>
      {role === "owner" && <p className={styles.intro}>Zgłoszenia dotyczą bieżącego najmu.</p>}
      {repairs.length ? (
        <ul className={styles.list}>
          {repairs.slice().sort((first, second) => second.createdAt.localeCompare(first.createdAt)).map((repair) => {
            const { id: recordId, title, description, reportingRole, createdAt, status, resolvedAt, resolvedBy } = repair;
            const resolved = status === "resolved";
            return (
              <li key={recordId} className={styles.entry}>
                <div className={styles.entryHeader}>
                  <h4>{title}</h4>
                  <span className={styles.badge} data-tone={resolved ? "positive" : undefined}>{resolved ? "Naprawione" : "Otwarte"}</span>
                </div>
                <p className={styles.multiline}>{description}</p>
                <p className={styles.muted}>Zgłoszenie {reportingRole === "owner" ? "właściciela" : "najemcy"} · <RentalDate value={createdAt} /></p>
                {resolvedAt && resolvedBy && (
                  <p className={styles.muted}>Zamknięte przez {resolvedBy === "owner" ? "właściciela" : "najemcę"} · <RentalDate value={resolvedAt} /></p>
                )}
                <RentalMutation key={status} {...form} recordId={recordId} initialSubmissionId={randomUUID()}
                  intent={resolved ? "reopen-repair" : "resolve-repair"}>
                  {resolved ? "Otwórz ponownie" : "Oznacz jako naprawione"}
                </RentalMutation>
              </li>
            );
          })}
        </ul>
      ) : <p className={styles.muted}>Brak zgłoszonych usterek.</p>}
      <RepairForm {...form} initialSubmissionId={randomUUID()} />
      {repairService && (
        <div className={styles.callout}>
          <p>Potrzebujesz pomocy w organizacji naprawy?</p>
          <ServiceShortcut serviceId={repairService.id}>Zapytaj o organizację naprawy</ServiceShortcut>
        </div>
      )}
    </PortalSection>
  );
}

export function AgencyDocuments({ folder, files }: {
  folder?: string;
  files: readonly OwnerDocumentLink[];
}) {
  return (
    <PortalSection id="owner-agency-documents" title="Dokumenty współpracy" icon="documents">
      {folder ? (
        <>
          <p className={styles.intro}>Google Drive osobno sprawdzi, czy Twoje konto ma dostęp do tych dokumentów.</p>
          {files.length > 0 && (
            <ul className={styles.documentLinks}>
              {files.map(({ href, label: fileLabel }) => (
                <li key={href}>
                  <a className={styles.actionButton} href={href} target="_blank" rel="noopener noreferrer">{fileLabel}</a>
                </li>
              ))}
            </ul>
          )}
          <a className={styles.actionButton} href={folder} target="_blank" rel="noopener noreferrer">Otwórz dokumenty w Google Drive</a>
        </>
      ) : <p className={styles.muted}>Dokumenty nie zostały jeszcze udostępnione.</p>}
    </PortalSection>
  );
}

function RentalDocuments({ id, role, documents }: { id: string } & (
  | { role: "owner"; documents: RentalData["ownerDocuments"] }
  | { role: "tenant"; documents: RentalData["tenantDocuments"] }
)) {
  const files = role === "owner"
    ? [
      { label: "Umowa najmu", href: documents?.rentalAgreementUrl },
      { label: "Protokół zdawczo-odbiorczy", href: documents?.handoverProtocolUrl },
      { label: "Dokumentacja fotograficzna", href: documents?.handoverPhotosUrl },
    ]
    : [
      { label: "Dokumentacja fotograficzna", href: documents?.photoArchiveUrl },
      { label: "Umowa najmu", href: documents?.rentalAgreementUrl },
    ];
  return (
    <PortalSection id={id} title={role === "owner" ? "Dokumenty najmu" : "Dokumenty"} icon="documents">
      {role === "owner" && <p className={styles.intro}>Dokumentacja fotograficzna dotyczy przekazania nieruchomości najemcom.</p>}
      <p className={styles.intro}>Google Drive osobno sprawdzi, czy Twoje konto ma dostęp do tych dokumentów.</p>
      <ul className={styles.documentLinks}>
        {files.map(({ label, href }, index) => (
          <li key={label} className={styles.rentalDocument}>
            {href ? (
              <a className={styles.actionButton} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
            ) : (
              <>
                <button type="button" className={styles.actionButton} disabled aria-describedby={`${id}-status-${index}`}>{label}</button>
                <span id={`${id}-status-${index}`} className={styles.muted}>Dokument w przygotowaniu</span>
              </>
            )}
          </li>
        ))}
      </ul>
    </PortalSection>
  );
}

function AgencyContact() {
  return (
    <PortalSection id="owner-agency-contact" title="Kontakt z agencją" icon="contacts">
      <dl className={styles.facts}>
        <div><dt>Numer telefonu</dt><dd><a className={styles.phone} href="tel:+48453053969">+48 453 053 969</a></dd></div>
        <div><dt>E-mail agencji</dt><dd><a className={styles.referenceLink} href="mailto:kontakt@serpakowski.pl">kontakt@serpakowski.pl</a></dd></div>
      </dl>
    </PortalSection>
  );
}

const serviceIntro = {
  owner: "Poniższe usługi mają charakter dodatkowy i są rozliczane odrębnie, o ile nie zostały uwzględnione w zawartej umowie najmu lub umowie pośrednictwa. Ostateczny koszt usługi ustalamy przed jej realizacją.",
  tenant: "Poniższe usługi mają charakter dodatkowy i są rozliczane odrębnie, o ile nie zostały uwzględnione w zawartej umowie najmu. Ostateczny koszt usługi ustalamy przed jej realizacją.",
};

function RentalServiceCatalogue({ id, role, services, ...form }: ActionProps & { id: string; role: RentalRole; services: RentalService[] }) {
  return (
    <PortalSection id={id} title="Dodatkowe usługi i wsparcie" icon="services">
      <p className={styles.intro}>Korzystanie ze Strefy najmu jest bezpłatne.</p>
      <p className={styles.intro}>{serviceIntro[role]}</p>
      {services.length ? (
        <>
          <p className={styles.intro}>Wysłanie zgłoszenia nie zobowiązuje do zakupu usługi.</p>
          <ul className={styles.services}>
            {services.map(({ id: serviceId, title, description, priceLabel, priceNote, monthlyAmountGrosz, partner, links }) => (
              <li key={serviceId} className={styles.service}>
                <div>
                  <h4>{title}</h4>
                  <p>{description}</p>
                  <p className={styles.amount}>{priceLabel}</p>
                  {monthlyAmountGrosz !== undefined && <p className={styles.muted}>{formatRentalPrice(monthlyAmountGrosz)} brutto miesięcznie</p>}
                  {priceNote && <p className={styles.muted}>{priceNote}</p>}
                  {partner && <p className={styles.muted}>Usługa realizowana przez naszych partnerów</p>}
                  {links?.length ? (
                    <ul>
                      {links.map(({ href, label }) => <li key={href}><a className={styles.referenceLink} href={href}>{label}</a></li>)}
                    </ul>
                  ) : null}
                </div>
                <ServiceShortcut serviceId={serviceId} serviceTitle={title}>Zapytaj o usługę</ServiceShortcut>
              </li>
            ))}
          </ul>
          <ServiceInquiryForm {...form} initialSubmissionId={randomUUID()}
            services={services.map(({ id: serviceId, title }) => ({ id: serviceId, title }))} />
        </>
      ) : <p className={styles.muted}>Brak dostępnych usług dodatkowych.</p>}
    </PortalSection>
  );
}

export default async function RentalPortal({ offerId, role, tenancy, agency, report, photos }: {
  offerId: string;
  agency?: ReactNode;
  report?: ReactNode;
  photos?: ReactNode;
} & ({ role: "owner"; tenancy?: RentalTenancy } | { role: "tenant"; tenancy: RentalTenancy })) {
  const id = (section: string) => `${role}-rental-${section}`;

  function ownerTabs(rental: ReactNode, catalogue?: ReactNode, repairs?: ReactNode) {
    return (
      <OwnerPortalTabs key={tenancy?.id} formId={id("inquiry")} rental={rental}
        agency={<>{agency}{report}{catalogue}<AgencyContact /></>}
        property={<>{repairs}{photos}</>} />
    );
  }

  if (!tenancy) return role === "owner" ? ownerTabs(<p className={styles.card}>Dane najmu nie są obecnie dostępne.</p>) : null;

  let data: RentalData;
  try {
    data = await readRentalData(tenancy, role);
  } catch {
    const error = <p role="alert" className={`${styles.card} ${formStyles.error}`}>Dane Strefy najmu są teraz niedostępne. Odśwież stronę, aby spróbować ponownie.</p>;
    return role === "owner" ? ownerTabs(error) : error;
  }
  const today = rentalToday();
  const services = getRentalServices(tenancy.propertyId, role, tenancy.rentGrosz, data.serviceOverrides);
  const form = { action: updateRental.bind(null, offerId, role), tenancyId: tenancy.id };

  const rental = (
    <>
      <RentalPayments {...form} id={id("payments")} role={role} payments={data.payments} today={today}
        enabled={data.variablePaymentsEnabled} totalConfirmedGrosz={data.totalConfirmedGrosz} paymentDay={tenancy.paymentDay} startsOn={tenancy.startsOn}
        endsOn={tenancy.endsOn} utilitiesFrom={tenancy.utilitiesFrom} depositGrosz={tenancy.depositGrosz} />
      {role === "owner"
        ? <RentalDocuments id={id("documents")} role={role} documents={data.ownerDocuments} />
        : <RentalDocuments id={id("documents")} role={role} documents={data.tenantDocuments} />}
      <RentalDetails id={id("details")} tenancy={tenancy} />
      <RentalContacts id={id("contacts")} role={role} contacts={data.contacts} />
    </>
  );
  const repairs = (
    <RentalRepairs {...form} id={id("repairs")} role={role} repairs={data.repairs}
      repairService={services.find(({ id: serviceId }) => serviceId === "repairs")} />
  );
  const renewal = (
    <RentalRenewal {...form} id={id("renewal")} role={role} renewal={data.renewal} endsOn={tenancy.endsOn} today={today}
      renewalService={role === "owner" ? services.find(({ id: serviceId }) => serviceId === "renewal") : undefined} />
  );
  const catalogue = <RentalServiceCatalogue {...form} id={id("services")} role={role} services={services} />;

  if (role === "owner") return ownerTabs(<>{rental}{renewal}</>, catalogue, repairs);

  return (
    <ServiceInquiryProvider key={`${role}:${tenancy.id}`} formId={id("inquiry")}>
      <div className={styles.portal}>
        {rental}
        {repairs}
        {renewal}
        {catalogue}
      </div>
    </ServiceInquiryProvider>
  );
}
