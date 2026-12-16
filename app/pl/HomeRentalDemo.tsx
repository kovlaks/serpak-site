"use client";

import { useState, type ReactNode } from "react";
import { demoTenancy, HomeRentalPayments, useHomeRentalPayments } from "./HomeRentalPayments";
import { homeRentalDemoData } from "./home-rental-demo-data";
import widget from "./home-rental-zone.module.css";
import PortalSection from "./oferta/[offerId]/PortalSection";
import styles from "./oferta/[offerId]/rental-portal.module.css";
import { DemoDate, DemoPhotoCaptionCover, DemoPhotoGallery, DemoReport, DemoSettlements, formatZloty } from "./owner-demo/DemoOwnerContent";
import demoStyles from "./owner-demo/demo-owner-content.module.css";

const tenants = [
  { name: "Anna Kowalska", phone: "+48 000 000 001", email: "anna.kowalska@example.com" },
  { name: "Piotr Kowalski", phone: "+48 000 000 002", email: "piotr.kowalski@example.com" },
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

function ServiceInquiry({ service, label = "Zapytaj o usługę" }: { service: string; label?: string }) {
  const [prepared, setPrepared] = useState(false);
  return (
    <details>
      <summary className={styles.actionButton}>{label}</summary>
      <div className={styles.callout}>
        <strong>Zapytaj o dodatkową usługę</strong>
        <p>{service}</p>
        {prepared ? <p role="status">Przygotowano zgłoszenie w tym widoku.</p> : (
          <button type="button" className={styles.actionButton} onClick={() => setPrepared(true)}>Przygotuj zgłoszenie</button>
        )}
      </div>
    </details>
  );
}

function DemoRepairs({ resolved, onToggle }: { resolved: boolean; onToggle: () => void }) {
  return (
    <PortalSection id="owner-demo-widget-repairs" title="Usterki i naprawy" icon="repairs" headingLevel={5}>
      <div className={styles.entryHeader}>
        <strong>Nieszczelny kran w kuchni</strong>
        <span className={styles.badge} data-tone={resolved ? "positive" : undefined}>{resolved ? "Naprawione" : "Otwarte"}</span>
      </div>
      <p className={styles.muted}>Zgłoszenie najemcy · 03.01.2027</p>
      <button type="button" className={styles.actionButton} onClick={onToggle}>
        {resolved ? "Otwórz ponownie" : "Oznacz jako naprawione"}
      </button>
      <ServiceInquiry service="Organizacja napraw i serwisu" label="Zapytaj o organizację naprawy" />
    </PortalSection>
  );
}

export function HomeRentalDemo({ settlementOverride }: { settlementOverride?: typeof homeRentalDemoData.settlement }) {
  const { startsOn, endsOn, handedOverOn, rent, adminFee, deposit } = demoTenancy;
  const paymentState = useHomeRentalPayments();
  const [repairResolved, setRepairResolved] = useState(false);
  const settlement = settlementOverride ?? homeRentalDemoData.settlement;
  const { installments } = settlement;
  const paidInstallments = installments.filter(({ paid }) => paid).length;
  return (
    <div className={`${styles.portal} ${demoStyles.sections}`}>
      <PortalSection id="owner-demo-widget-rental" title="Najem" icon="payments" headingLevel={4} summary={
        <GroupSummary subtitle="Czynsz · Opłaty · Dokumenty">
          <span>{formatZloty(rent)} / mies.</span>
          <span>{paymentState.nextOutstanding
            ? <>Najbliższy termin: <DemoDate value={paymentState.nextOutstanding.dueOn} /></>
            : "Brak oczekujących płatności"}</span>
        </GroupSummary>
      }>
        <HomeRentalPayments {...paymentState} />
        <PortalSection id="owner-demo-widget-documents" title="Dokumenty najmu" icon="documents" headingLevel={5}>
          <p className={styles.intro}>Dokumentacja fotograficzna dotyczy przekazania nieruchomości najemcom.</p>
          <div className={styles.list}>
            <DemoDocument title="Umowa najmu">
              <p>Okres najmu · <DemoDate value={startsOn} /> – <DemoDate value={endsOn} /></p>
              <p>Czynsz najmu · {formatZloty(rent)} miesięcznie</p>
            </DemoDocument>
            <DemoDocument title="Protokół zdawczo-odbiorczy">
              <p>Przekazanie mieszkania · <DemoDate value={handedOverOn} /></p>
              <p>Przekazano dwa komplety kluczy. Stan licznika energii elektrycznej wynosił 1 250 kWh.</p>
            </DemoDocument>
            <DemoDocument title="Dokumentacja fotograficzna">
              <div className="relative">
                <img src={homeRentalDemoData.documentationPhoto.url} loading="lazy" alt={homeRentalDemoData.documentationPhoto.alt} />
                <DemoPhotoCaptionCover url={homeRentalDemoData.documentationPhoto.url} />
              </div>
            </DemoDocument>
          </div>
        </PortalSection>
        <PortalSection id="owner-demo-widget-details" title="Informacje o najmie" icon="details" headingLevel={5}>
          <dl className={styles.facts}>
            <div><dt>Status najmu</dt><dd>Aktywny</dd></div>
            <div><dt>Początek najmu</dt><dd><DemoDate value={startsOn} /></dd></div>
            <div><dt>Koniec najmu</dt><dd><DemoDate value={endsOn} /></dd></div>
            <div><dt>Czynsz najmu</dt><dd>{formatZloty(rent)}</dd></div>
            <div><dt>Opłaty administracyjne</dt><dd>{formatZloty(adminFee)}</dd></div>
            <div><dt>Kaucja</dt><dd>{formatZloty(deposit)}</dd></div>
            <div><dt>Termin płatności</dt><dd>Do 10. dnia miesiąca</dd></div>
          </dl>
        </PortalSection>
        <PortalSection id="owner-demo-widget-contacts" title="Dane najemców" icon="contacts" headingLevel={5}>
          <dl className={styles.facts}>
            {tenants.map(({ name, phone, email }) => (
              <div key={name}>
                <dt>Imię i nazwisko</dt><dd>{name}</dd>
                <dt>Numer telefonu</dt><dd>{phone}</dd>
                <dt>Adres e-mail</dt><dd>{email}</dd>
              </div>
            ))}
          </dl>
        </PortalSection>
        <PortalSection id="owner-demo-widget-renewal" title="Przedłużenie najmu" icon="renewal" headingLevel={5}>
          <p>Koniec najmu <strong><DemoDate value={endsOn} /></strong>.</p>
          <p className={styles.callout}>Najemca zgłosił zainteresowanie przedłużeniem najmu.</p>
          <ServiceInquiry service="Przedłużenie umowy najmu" label="Zapytaj o przedłużenie umowy" />
          <p className={styles.muted}>Zgłoszenie zainteresowania przedłużeniem najmu nie stanowi zmiany ani przedłużenia umowy najmu.</p>
        </PortalSection>
      </PortalSection>

      <PortalSection id="owner-demo-widget-agency" title="Agencja" icon="settlement" headingLevel={4} summary={
        <GroupSummary subtitle="Rozliczenia · Raporty · Usługi">
          <span>Opłacone raty: {paidInstallments} z {installments.length}</span>
          <span className={widget.installmentProgress} aria-hidden="true">
            {installments.map(({ number, paid }) => (
              <span className={widget.installmentMarker} key={number} data-paid={paid || undefined}>{paid && "✓"}</span>
            ))}
          </span>
        </GroupSummary>
      }>
        <PortalSection id="owner-demo-widget-settlements" title="Rozliczenia z agencją" icon="settlement" headingLevel={5}>
          <div className={widget.settlements}>
            <DemoSettlements data={homeRentalDemoData} headingLevel={5} locale="pl" settlementOverride={settlementOverride} />
          </div>
        </PortalSection>
        <PortalSection id="owner-demo-widget-agency-documents" title="Dokumenty współpracy" icon="documents" headingLevel={5}>
          <DemoDocument title="Umowa pośrednictwa">
            <p>Najem Split · <DemoDate value={homeRentalDemoData.rental.brokerageAgreementSignedOn} /></p>
            <p>Prowizja za pośrednictwo · {formatZloty(settlement.total)}</p>
          </DemoDocument>
        </PortalSection>
        <PortalSection id="owner-demo-widget-report" title="Raport właściciela" icon="report" headingLevel={5}>
          <DemoReport data={homeRentalDemoData} id="owner-demo-widget" headingLevel={5} locale="pl" />
        </PortalSection>
        <PortalSection id="owner-demo-widget-services" title="Dodatkowe usługi i wsparcie" icon="services" headingLevel={5}>
          <p className={styles.intro}>Korzystanie ze Strefy najmu jest bezpłatne. Koszt dodatkowych usług ustalamy przed ich realizacją.</p>
          <ul className={styles.services}>
            {["Organizacja napraw i serwisu", "Przedłużenie umowy najmu"].map((service) => (
              <li key={service} className={styles.service}>
                <strong>{service}</strong>
                <ServiceInquiry service={service} />
              </li>
            ))}
          </ul>
        </PortalSection>
        <PortalSection id="owner-demo-widget-agency-contact" title="Kontakt z agencją" icon="contacts" headingLevel={5}>
          <dl className={styles.facts}>
            <div><dt>Numer telefonu</dt><dd>+48 000 000 003</dd></div>
            <div><dt>E-mail agencji</dt><dd>agencja@example.com</dd></div>
          </dl>
        </PortalSection>
      </PortalSection>

      <PortalSection id="owner-demo-widget-property" title="Nieruchomość" icon="details" headingLevel={4} summary={
        <GroupSummary subtitle="Usterki · Naprawy · Zdjęcia">
          <span>{repairResolved ? "Brak aktywnych usterek" : "1 aktywna usterka"}</span>
        </GroupSummary>
      }>
        <DemoRepairs resolved={repairResolved} onToggle={() => setRepairResolved(!repairResolved)} />
        <PortalSection id="owner-demo-widget-photos" title="Zdjęcia dla właściciela" icon="photos" headingLevel={5}>
          <div className={widget.gallery}>
            <DemoPhotoGallery photos={homeRentalDemoData.photos} compact locale="pl" hideEmbeddedCaptions />
          </div>
        </PortalSection>
      </PortalSection>
    </div>
  );
}
