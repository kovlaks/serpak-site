import { createHomepageSeoMetadata } from "../seo";
import HomePageClient from "./HomePageClient";

export const metadata = createHomepageSeoMetadata("pl");

export default function PlPage() {
  return <HomePageClient />;
}
