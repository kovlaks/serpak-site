import type { Metadata } from "next";
import { demoCopy } from "../../owner-demo/demo-copy";
import FullDemoOwnerPage from "../../owner-demo/FullDemoOwnerPage";

export const metadata: Metadata = {
  title: `${demoCopy.pl.pageTitle} | SERPAKOWSKI Nieruchomości`,
  description: demoCopy.pl.pageDescription,
};

export default function OwnerDemoPage() {
  return <FullDemoOwnerPage exitHref="/pl/oferta/01U-1126#strefa-wlasciciela" />;
}
