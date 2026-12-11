import type { Metadata } from "next";
import { connection } from "next/server";
import { SiteFooterPl } from "../../../components/layout/SiteFooterPl";
import { SiteHeaderPl } from "../../../components/layout/SiteHeaderPl";
import { isChristmasGiftExpired } from "../../../lib/christmas-gift-campaign";
import { ChristmasEditorial } from "../../pl/boze-narodzenie/ChristmasEditorial";
import { ChristmasGift } from "../../pl/boze-narodzenie/ChristmasGift";
import { ChristmasGiftForm } from "../../pl/boze-narodzenie/ChristmasGiftForm";
import { christmasEditorialRu, christmasGiftRu, christmasMetadataRu } from "./content";

const { title, description, canonical } = christmasMetadataRu;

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
    locale: "ru_RU",
  },
  twitter: { card: "summary", title, description },
};

export default async function ChristmasPage() {
  await connection();

  return (
    <>
      <SiteHeaderPl locale="ru" />
      <main>
        <ChristmasEditorial content={christmasEditorialRu}>
          <ChristmasGift content={christmasGiftRu}>
            <ChristmasGiftForm
              content={christmasGiftRu.form}
              sourcePage="/ru/rozhdestvo"
              expiredOnServer={isChristmasGiftExpired()}
            />
          </ChristmasGift>
        </ChristmasEditorial>
      </main>
      <SiteFooterPl locale="ru" />
    </>
  );
}
