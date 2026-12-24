import type { Metadata } from "next";
import { demoCopy } from "../../owner-demo/demo-copy";
import FullDemoOwnerPage from "../../owner-demo/FullDemoOwnerPage";

export const metadata: Metadata = {
  title: `${demoCopy.pl.pageTitle} | SERPAKOWSKI Nieruchomości`,
  description: demoCopy.pl.pageDescription,
};

export default async function OwnerDemoPage({ searchParams }: {
  searchParams: Promise<{ from?: string | string[] }>;
}) {
  const { from } = await searchParams;
  const exitHref = from === "home"
    ? "/pl#podglad-strefy-najmu"
    : "/pl/oferta/01U-1126#strefa-wlasciciela";
  return <FullDemoOwnerPage exitHref={exitHref} />;
}
