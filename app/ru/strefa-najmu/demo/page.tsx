import type { Metadata } from "next";
import { demoCopy } from "../../../pl/owner-demo/demo-copy";
import FullDemoOwnerPage from "../../../pl/owner-demo/FullDemoOwnerPage";

const title = `${demoCopy.ru.pageTitle} | SERPAKOWSKI Nieruchomości`;
const description = demoCopy.ru.pageDescription;

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: "SERPAKOWSKI Nieruchomości",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RussianOwnerDemoPage() {
  return <FullDemoOwnerPage locale="ru" exitHref="/ru#podglad-strefy-najmu" />;
}
