import type { Metadata } from "next";
import { connection } from "next/server";
import { SiteFooterEn } from "../../../components/layout/SiteFooterEn";
import { SiteHeaderEn } from "../../../components/layout/SiteHeaderEn";
import { isChristmasGiftExpired } from "../../../lib/christmas-gift-campaign";
import { ChristmasEditorial } from "../../pl/boze-narodzenie/ChristmasEditorial";
import { ChristmasGift } from "../../pl/boze-narodzenie/ChristmasGift";
import { ChristmasGiftForm } from "../../pl/boze-narodzenie/ChristmasGiftForm";
import { christmasEditorialEn, christmasGiftEn, christmasMetadataEn } from "./content";

const { title, description, canonical } = christmasMetadataEn;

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
    locale: "en_GB",
  },
  twitter: { card: "summary", title, description },
};

export default async function ChristmasPage() {
  await connection();

  return (
    <>
      <SiteHeaderEn />
      <main>
        <ChristmasEditorial content={christmasEditorialEn}>
          <ChristmasGift content={christmasGiftEn}>
            <ChristmasGiftForm
              content={christmasGiftEn.form}
              sourcePage="/en/christmas"
              expiredOnServer={isChristmasGiftExpired()}
            />
          </ChristmasGift>
        </ChristmasEditorial>
      </main>
      <SiteFooterEn />
    </>
  );
}
