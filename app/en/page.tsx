import { createHomepageSeoMetadata } from "../seo";
import HomePageClient from "../pl/HomePageClient";

export const metadata = createHomepageSeoMetadata("en");

export default function EnPage() {
  return <HomePageClient locale="en" />;
}
