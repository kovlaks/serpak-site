"use client";

import { useState, type ReactNode } from "react";
import { demoTenancy, HomeRentalPayments, useHomeRentalPayments } from "./HomeRentalPayments";
import { homeRentalDemoCopy, type HomeRentalDemoCopy } from "./home-rental-demo-copy";
import { homeRentalDemoData, homeRentalDemoRuData } from "./home-rental-demo-data";
import widget from "./home-rental-zone.module.css";
import PortalSection from "./oferta/[offerId]/PortalSection";
import styles from "./oferta/[offerId]/rental-portal.module.css";
import { DemoDate, DemoPhotoCaptionCover, DemoPhotoGallery, DemoReport, DemoSettlements, formatZloty } from "./owner-demo/DemoOwnerContent";
import demoStyles from "./owner-demo/demo-owner-content.module.css";

const tenants = [
  { names: { pl: "Anna Kowalska", ru: "Анна Ковальская" }, phone: "+48 000 000 001", email: "anna.kowalska@example.com" },
  { names: { pl: "Piotr Kowalski", ru: "Пётр Ковальский" }, phone: "+48 000 000 002", email: "piotr.kowalski@example.com" },
];

function GroupSummary({ subtitle, children }: { subtitle: string; children: ReactNode }) {
  return (
    <span className={widget.groupSummary}>
      <span>{subtitle}</span>
      <span className={widget.groupDetails}>{children}</span>
    </span>
  );
}

function DemoDocument({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className={widget.document}>
      <summary className={styles.actionButton}>{title}</summary>
      <div className={styles.callout}>{children}</div>
    </details>
  );
}

function ServiceInquiry({ service, label, copy }: { service: string; label?: string; copy: HomeRentalDemoCopy["inquiry"] }) {
  const [prepared, setPrepared] = useState(false);
  return (
    <details>
      <summary className={styles.actionButton}>{label ?? copy.label}</summary>
      <div className={styles.callout}>
        <strong>{copy.heading}</strong>
        <p>{service}</p>
        {prepared ? <p role="status">{copy.feedback}</p> : (
          <button type="button" className={styles.actionButton} onClick={() => setPrepared(true)}>{copy.prepare}</button>
        )}
      </div>
    </details>
  );
}

function DemoRepairs({ resolved, onToggle, copy }: { resolved: boolean; onToggle: () => void; copy: HomeRentalDemoCopy }) {
  return (
    <PortalSection id="owner-demo-widget-repairs" title={copy.repairs} icon="repairs" headingLevel={5}>
      <div className={styles.entryHeader}>
        <strong>{copy.repairIssue}</strong>
        <span className={styles.badge} data-tone={resolved ? "positive" : undefined}>{resolved ? copy.repairResolved : copy.repairOpen}</span>
      </div>
      <p className={styles.muted}>{copy.repairReportedBy} · 03.01.2027</p>
      <button type="button" className={styles.actionButton} onClick={onToggle}>
        {resolved ? copy.repairReopen : copy.repairResolve}
      </button>
      <ServiceInquiry service={copy.repairService} label={copy.repairInquiry} copy={copy.inquiry} />
    </PortalSection>
  );
}

export function HomeRentalDemo({ locale = "pl", settlementOverride }: {
  locale?: keyof typeof homeRentalDemoCopy;
  settlementOverride?: typeof homeRentalDemoData.settlement;
}) {
  const copy = homeRentalDemoCopy[locale];
  const data = locale === "ru" ? homeRentalDemoRuData : homeRentalDemoData;
  const { startsOn, endsOn, handedOverOn, rent, adminFee, deposit } = demoTenancy;
  const paymentState = useHomeRentalPayments();
  const [repairResolved, setRepairResolved] = useState(false);
  const settlement = settlementOverride ?? data.settlement;
  const { installments } = settlement;
  const paidInstallments = installments.filter(({ paid }) => paid).length;
  return (
    <div className={`${styles.portal} ${demoStyles.sections}`}>
      <PortalSection id="owner-demo-widget-rental" title={copy.rental} icon="payments" headingLevel={4} summary={
        <GroupSummary subtitle={copy.rentalSubtitle}>
          <span>{formatZloty(rent)} {copy.perMonthShort}</span>
          <span>{paymentState.nextOutstanding
            ? <>{copy.deadline} <DemoDate value={paymentState.nextOutstanding.dueOn} /></>
            : copy.noOutstanding}</span>
        </GroupSummary>
      }>
        <HomeRentalPayments {...paymentState} locale={locale} />
        <PortalSection id="owner-demo-widget-documents" title={copy.rentalDocuments} icon="documents" headingLevel={5}>
          <p className={styles.intro}>{copy.rentalDocumentsIntro}</p>
          <div className={styles.list}>
            <DemoDocument title={copy.rentalAgreement}>
              <p>{copy.rentalPeriod} · <DemoDate value={startsOn} /> – <DemoDate value={endsOn} /></p>
              <p>{copy.rent} · {formatZloty(rent)} {copy.perMonth}</p>
            </DemoDocument>
            <DemoDocument title={copy.handoverDocument}>
              <p>{copy.handoverDate} · <DemoDate value={handedOverOn} /></p>
              <p>{copy.handoverDetails}</p>
            </DemoDocument>
            <DemoDocument title={copy.photographicRecord}>
              <div className="relative">
                <img src={data.documentationPhoto.url} loading="lazy" alt={data.documentationPhoto.alt} />
                <DemoPhotoCaptionCover url={data.documentationPhoto.url} locale={locale} />
              </div>
            </DemoDocument>
          </div>
        </PortalSection>
        <PortalSection id="owner-demo-widget-details" title={copy.rentalDetails} icon="details" headingLevel={5}>
          <dl className={styles.facts}>
            <div><dt>{copy.rentalStatus}</dt><dd>{copy.rentalActive}</dd></div>
            <div><dt>{copy.rentalStart}</dt><dd><DemoDate value={startsOn} /></dd></div>
            <div><dt>{copy.rentalEnd}</dt><dd><DemoDate value={endsOn} /></dd></div>
            <div><dt>{copy.rent}</dt><dd>{formatZloty(rent)}</dd></div>
            <div><dt>{copy.adminFee}</dt><dd>{formatZloty(adminFee)}</dd></div>
            <div><dt>{copy.deposit}</dt><dd>{formatZloty(deposit)}</dd></div>
            <div><dt>{copy.paymentDue}</dt><dd>{copy.paymentDueDay}</dd></div>
          </dl>
        </PortalSection>
        <PortalSection id="owner-demo-widget-contacts" title={copy.tenantContacts} icon="contacts" headingLevel={5}>
          <dl className={styles.facts}>
            {tenants.map(({ names, phone, email }) => (
              <div key={email}>
                <dt>{copy.fullName}</dt><dd>{names[locale]}</dd>
                <dt>{copy.phone}</dt><dd>{phone}</dd>
                <dt>{copy.email}</dt><dd>{email}</dd>
              </div>
            ))}
          </dl>
        </PortalSection>
        <PortalSection id="owner-demo-widget-renewal" title={copy.renewal} icon="renewal" headingLevel={5}>
          <p>{copy.rentalEnd} <strong><DemoDate value={endsOn} /></strong>.</p>
          <p className={styles.callout}>{copy.renewalInterest}</p>
          <ServiceInquiry service={copy.renewalService} label={copy.renewalInquiry} copy={copy.inquiry} />
          <p className={styles.muted}>{copy.renewalNote}</p>
        </PortalSection>
      </PortalSection>

      <PortalSection id="owner-demo-widget-agency" title={copy.agency} icon="settlement" headingLevel={4} summary={
        <GroupSummary subtitle={copy.agencySubtitle}>
          <span>{copy.paidInstallments(paidInstallments, installments.length)}</span>
          <span className={widget.installmentProgress} aria-hidden="true">
            {installments.map(({ number, paid }) => (
              <span className={widget.installmentMarker} key={number} data-paid={paid || undefined}>{paid && "✓"}</span>
            ))}
          </span>
        </GroupSummary>
      }>
        <PortalSection id="owner-demo-widget-settlements" title={copy.settlements} icon="settlement" headingLevel={5}>
          <div className={widget.settlements}>
            <DemoSettlements data={data} headingLevel={5} locale={locale} settlementOverride={settlementOverride} />
          </div>
        </PortalSection>
        <PortalSection id="owner-demo-widget-agency-documents" title={copy.agencyDocuments} icon="documents" headingLevel={5}>
          <DemoDocument title={copy.brokerageAgreement}>
            <p>{copy.split} · <DemoDate value={data.rental.brokerageAgreementSignedOn} /></p>
            <p>{copy.brokerageCommission} · {formatZloty(settlement.total)}</p>
          </DemoDocument>
        </PortalSection>
        <PortalSection id="owner-demo-widget-report" title={copy.report} icon="report" headingLevel={5}>
          <DemoReport data={data} id="owner-demo-widget" headingLevel={5} locale={locale} />
        </PortalSection>
        <PortalSection id="owner-demo-widget-services" title={copy.services} icon="services" headingLevel={5}>
          <p className={styles.intro}>{copy.servicesIntro}</p>
          <ul className={styles.services}>
            {[copy.repairService, copy.renewalService].map((service) => (
              <li key={service} className={styles.service}>
                <strong>{service}</strong>
                <ServiceInquiry service={service} copy={copy.inquiry} />
              </li>
            ))}
          </ul>
        </PortalSection>
        <PortalSection id="owner-demo-widget-agency-contact" title={copy.agencyContact} icon="contacts" headingLevel={5}>
          <dl className={styles.facts}>
            <div><dt>{copy.phone}</dt><dd>+48 000 000 003</dd></div>
            <div><dt>{copy.agencyEmail}</dt><dd>agencja@example.com</dd></div>
          </dl>
        </PortalSection>
      </PortalSection>

      <PortalSection id="owner-demo-widget-property" title={copy.property} icon="details" headingLevel={4} summary={
        <GroupSummary subtitle={copy.propertySubtitle}>
          <span>{repairResolved ? copy.noActiveRepairs : copy.activeRepair}</span>
        </GroupSummary>
      }>
        <DemoRepairs resolved={repairResolved} onToggle={() => setRepairResolved(!repairResolved)} copy={copy} />
        <PortalSection id="owner-demo-widget-photos" title={copy.photos} icon="photos" headingLevel={5}>
          <div className={widget.gallery}>
            <DemoPhotoGallery photos={data.photos} compact locale={locale} hideEmbeddedCaptions />
          </div>
        </PortalSection>
      </PortalSection>
    </div>
  );
}
