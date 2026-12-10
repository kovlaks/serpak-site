import { createSeoMetadata, seoAlternates } from "../seo";
import HomePageClient from "../pl/HomePageClient";

export const metadata = createSeoMetadata({
  title: "SERPAKOWSKI Nieruchomości | Real Estate Agency in Warsaw",
  description: "Comprehensive apartment letting services in Warsaw. Solo and Split Plans, commission in 12 interest-free instalments, no tenant commission under our landlord-focused service, and additional services for property owners.",
  canonicalPath: "/en",
  languages: seoAlternates.home,
  locale: "en_US",
});

export default function EnPage() {
  return <HomePageClient locale="en" />;
}
