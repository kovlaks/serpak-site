import type { Metadata } from "next";
import { demoCopy } from "../../../pl/owner-demo/demo-copy";
import FullDemoOwnerPage from "../../../pl/owner-demo/FullDemoOwnerPage";

const title = demoCopy.en.pageTitle;
const description = demoCopy.en.pageDescription;

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: "SERPAKOWSKI Nieruchomości",
    type: "website",
    locale: "en_GB",
  },
};

export default function EnglishOwnerDemoPage() {
  return <FullDemoOwnerPage locale="en" exitHref="/en#podglad-strefy-najmu" />;
}
