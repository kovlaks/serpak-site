import HomePageClient from "../pl/HomePageClient";
import { createHomepageSeoMetadata } from "../seo";

export const metadata = createHomepageSeoMetadata("ru");

export default function RuPage() {
  return <HomePageClient locale="ru" />;
}
