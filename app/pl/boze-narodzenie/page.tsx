import type { Metadata } from "next";
import { connection } from "next/server";
import { SiteFooterPl } from "../../../components/layout/SiteFooterPl";
import { SiteHeaderPl } from "../../../components/layout/SiteHeaderPl";
import { isChristmasGiftExpired } from "../../../lib/christmas-gift-campaign";
import { ChristmasEditorial } from "./ChristmasEditorial";
import { ChristmasGift } from "./ChristmasGift";
import { ChristmasGiftForm } from "./ChristmasGiftForm";
import { christmasEditorialPl, christmasGiftPl, christmasMetadataPl } from "./content";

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

export default async function ChristmasPage() {
  await connection();

  return (
    <>
      <SiteHeaderPl />
      <main>
        <ChristmasEditorial content={christmasEditorialPl}>
          <ChristmasGift content={christmasGiftPl}>
            <ChristmasGiftForm
              content={christmasGiftPl.form}
              sourcePage="/pl/boze-narodzenie"
              expiredOnServer={isChristmasGiftExpired()}
            />
          </ChristmasGift>
        </ChristmasEditorial>
      </main>
      <SiteFooterPl />
    </>
  );
}
