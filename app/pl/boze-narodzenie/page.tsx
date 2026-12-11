import type { Metadata } from "next";
import { SiteFooterPl } from "../../../components/layout/SiteFooterPl";
import { SiteHeaderPl } from "../../../components/layout/SiteHeaderPl";
import { ChristmasEditorial } from "./ChristmasEditorial";
import { christmasEditorialPl, christmasMetadataPl } from "./content";

const { title, description, canonical } = christmasMetadataPl;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    title,
    description,
    url: canonical,
    siteName: "SERPAKOWSKI Nieruchomości",
    type: "website",
    locale: "pl_PL",
  },
  twitter: { card: "summary", title, description },
};

export default function ChristmasPage() {
  return (
    <>
      <SiteHeaderPl />
      <main>
        <ChristmasEditorial content={christmasEditorialPl} />
      </main>
      <SiteFooterPl />
    </>
  );
}
