import { randomUUID } from "node:crypto";
import type { ReactNode } from "react";
import { getOwnerDriveFolderUrl } from "../../../../lib/owner-access";
import { getOwnerDocumentLinks, type OwnerDocumentLink } from "../../../../lib/owner-document-links";
import { readRentalData, rentalToday, type RentalTenancy } from "../../../../lib/rental-data";
import { formatRentalPrice, getRentalServices, type RentalRole, type RentalService } from "../../../../lib/rental-services";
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

const paymentCategories = { rent: "Czynsz najmu", administrative: "Opłaty administracyjne", deposit: "Kaucja", other: "Inna opłata" } as const;

function RentalPayments({ id, role, payments, today, ...form }: ActionProps & {
  id: string;
  role: RentalRole;
  payments: RentalData["payments"];
  today: string;
}) {
  const byDueDate = payments.slice().sort((first, second) => first.dueOn.localeCompare(second.dueOn));
  const confirmed = payments.filter(({ ownerConfirmedAt }) => ownerConfirmedAt);
  const upcoming = byDueDate.find(({ dueOn, ownerConfirmedAt }) => dueOn >= today && !ownerConfirmedAt);
  return (
    <PortalSection id={id} title="Harmonogram płatności" icon="payments"
      summary={upcoming && <>Następna płatność: <RentalDate value={upcoming.dueOn} compact /> · {formatRentalPrice(upcoming.amountGrosz)}</>}>
      {payments.length ? (
        <>
          <p className={styles.intro}>Harmonogram pokazuje deklaracje najemcy i potwierdzenia właściciela. Przelewy odbywają się poza Strefą najmu.</p>
          <dl className={styles.summary}>
            <div>
              <dt>Wpłaty potwierdzone</dt>
              <dd>{confirmed.length} · {formatRentalPrice(confirmed.reduce((total, { amountGrosz }) => total + amountGrosz, 0))}</dd>
            </div>
            <div>
              <dt>Najbliższy termin płatności</dt>
              <dd>{upcoming ? <><RentalDate value={upcoming.dueOn} /> · {formatRentalPrice(upcoming.amountGrosz)}</> : "Brak"}</dd>
            </div>
          </dl>
          <ul className={styles.list}>
            {byDueDate.map((payment) => {
              const { id: recordId, description, category, dueOn, amountGrosz, tenantDeclaredAt, ownerConfirmedAt } = payment;
              const overdue = dueOn < today && !ownerConfirmedAt;
              const hasAction = role === "owner" ? !ownerConfirmedAt : !tenantDeclaredAt;
              return (
                <li key={recordId} className={styles.entry}>
                  <div className={styles.entryHeader}>
                    <h4>{description}</h4>
                    <span className={styles.amount}>{formatRentalPrice(amountGrosz)}</span>
                  </div>
                  <p className={styles.muted}>{paymentCategories[category]} · Termin płatności <RentalDate value={dueOn} /></p>
                  <div className={styles.badges}>
                    {ownerConfirmedAt ? <span className={styles.badge} data-tone="positive">Wpłata potwierdzona</span>
                      : tenantDeclaredAt ? <span className={styles.badge}>Płatność wysłana</span>
                      : !overdue && <span className={styles.badge}>Oczekuje na płatność</span>}
                    {overdue && <span className={styles.badge} data-tone="due">Termin płatności minął</span>}
                  </div>
                  {overdue && !tenantDeclaredAt && <p className={styles.muted}>Brak deklaracji najemcy i potwierdzenia właściciela.</p>}
                  {tenantDeclaredAt && <p className={styles.muted}>Deklaracja najemcy <RentalDate value={tenantDeclaredAt} /></p>}
                  {ownerConfirmedAt && <p className={styles.muted}>Potwierdzenie właściciela <RentalDate value={ownerConfirmedAt} /></p>}
                  {hasAction && (
                    <RentalMutation {...form} recordId={recordId} initialSubmissionId={randomUUID()}
                      intent={role === "owner" ? "confirm-payment" : "declare-payment"}>
                      {role === "owner" ? "Potwierdź otrzymanie wpłaty" : "Oznacz płatność jako wysłaną"}
                    </RentalMutation>
                  )}
                </li>
              );
            })}
          </ul>
        </>
      ) : <p className={styles.muted}>Harmonogram płatności nie został jeszcze udostępniony.</p>}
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

function RentalRepairs({ id, repairs, repairService, ...form }: ActionProps & {
  id: string;
  repairs: RentalData["repairs"];
  repairService?: RentalService;
}) {
  const openCount = repairs.filter(({ status }) => status === "open").length;
  return (
    <PortalSection id={id} title="Usterki i naprawy" icon="repairs" summary={`Otwarte zgłoszenia: ${openCount}`}>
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

export function RentalDocuments({ id, folder, label = "Otwórz dokumenty", files = [] }: {
  id: string;
  folder?: string;
  label?: string;
  files?: readonly OwnerDocumentLink[];
}) {
  return (
    <PortalSection id={id} title="Dokumenty" icon="documents">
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
          <a className={styles.actionButton} href={folder} target="_blank" rel="noopener noreferrer">{label}</a>
        </>
      ) : <p className={styles.muted}>Dokumenty nie zostały jeszcze udostępnione.</p>}
    </PortalSection>
  );
}

function TenantDocuments({ id, documents }: { id: string; documents: RentalData["tenantDocuments"] }) {
  const files = [
    { label: "Dokumentacja fotograficzna", href: documents?.photoArchiveUrl },
    { label: "Umowa najmu", href: documents?.rentalAgreementUrl },
  ];
  return (
    <PortalSection id={id} title="Dokumenty" icon="documents">
      <p className={styles.intro}>Google Drive osobno sprawdzi, czy Twoje konto ma dostęp do tych dokumentów.</p>
      <ul className={styles.documentLinks}>
        {files.map(({ label, href }, index) => (
          <li key={label} className={styles.tenantDocument}>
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
  role: RentalRole;
  tenancy: RentalTenancy;
  agency?: ReactNode;
  report?: ReactNode;
  photos?: ReactNode;
}) {
  const ownerFolder = role === "owner" ? getOwnerDriveFolderUrl(offerId) : undefined;
  const ownerFiles = role === "owner" ? getOwnerDocumentLinks(offerId, ownerFolder) : [];
  const ownerSections = role === "owner" ? { agency, report, photos } : undefined;
  const id = (section: string) => `${role}-rental-${section}`;
  let data: RentalData;
  try {
    data = await readRentalData(tenancy, role);
  } catch {
    return (
      <div className={styles.portal}>
        <p role="alert" className={`${styles.card} ${formStyles.error}`}>Dane Strefy najmu są teraz niedostępne. Odśwież stronę, aby spróbować ponownie.</p>
        {ownerSections?.agency}
        {ownerSections && <RentalDocuments id={id("documents")} folder={ownerFolder} files={ownerFiles} />}
        {ownerSections?.report}
        {ownerSections?.photos}
      </div>
    );
  }
  const today = rentalToday();
  const services = getRentalServices(tenancy.propertyId, role, tenancy.rentGrosz, data.serviceOverrides);
  const form = { action: updateRental.bind(null, offerId, role), tenancyId: tenancy.id };

  return (
    <ServiceInquiryProvider key={`${role}:${tenancy.id}`} formId={id("inquiry")}>
      <div className={styles.portal}>
        {ownerSections?.agency}
        <RentalPayments {...form} id={id("payments")} role={role} payments={data.payments} today={today} />
        {role === "owner"
          ? <RentalDocuments id={id("documents")} folder={ownerFolder} files={ownerFiles} />
          : <TenantDocuments id={id("documents")} documents={data.tenantDocuments} />}
        <RentalDetails id={id("details")} tenancy={tenancy} />
        <RentalContacts id={id("contacts")} role={role} contacts={data.contacts} />
        <RentalRepairs {...form} id={id("repairs")} repairs={data.repairs} repairService={services.find(({ id: serviceId }) => serviceId === "repairs")} />
        <RentalRenewal {...form} id={id("renewal")} role={role} renewal={data.renewal} endsOn={tenancy.endsOn} today={today}
          renewalService={role === "owner" ? services.find(({ id: serviceId }) => serviceId === "renewal") : undefined} />
        {ownerSections?.report}
        {ownerSections?.photos}
        <RentalServiceCatalogue {...form} id={id("services")} role={role} services={services} />
      </div>
    </ServiceInquiryProvider>
  );
}
