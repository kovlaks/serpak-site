import type { Metadata } from "next";
import { DemoOwnerSections, DemoRentalStatus } from "../../owner-demo/DemoOwnerContent";
import { fullDemoOwnerData } from "../../owner-demo/full-demo-data";
import propertyStyles from "../../oferta/[offerId]/property.module.css";

export const metadata: Metadata = {
  title: "Strefa właściciela - DEMO | SERPAKOWSKI Nieruchomości",
  description: "Przykładowy panel właściciela Strefy Najmu.",
};

export default function OwnerDemoPage() {
  const { property, rental } = fullDemoOwnerData;

  return (
    <div className={propertyStyles.page}>
      <header className={propertyStyles.masthead}>
        <div className={`${propertyStyles.container} ${propertyStyles.mastheadInner}`}>
          <a className={propertyStyles.brand} href="/pl">
            <img src="/logo.png" alt="" width={42} height={42} />
            <span>SERPAKOWSKI <small>Nieruchomości</small></span>
          </a>
          <a className={propertyStyles.mastheadLink} href="/pl/oferta/01U-1126#strefa-wlasciciela">Zakończ demo</a>
        </div>
      </header>
      <main className={`${propertyStyles.container} grid gap-5 pt-6 sm:gap-6 sm:pt-9`}>
        <header>
          <h1 className="font-serif text-3xl leading-tight sm:text-4xl">Strefa właściciela - DEMO</h1>
          <p className="mt-2 text-sm text-[#506168] sm:text-base">To jest wersja demonstracyjna. Wszystkie dane są przykładowe.</p>
          <p className="mt-3 font-semibold">{property.name} <span className="font-normal text-[#506168]">· {property.location}</span></p>
        </header>
        <DemoRentalStatus rental={rental} />
        <DemoOwnerSections />
      </main>
    </div>
  );
}
