import { LandlordPage } from "./LandlordPage";
import { createLandlordMetadata } from "./landlord-seo";

export const metadata = createLandlordMetadata("pl");

export default function Page() {
  return <LandlordPage locale="pl" />;
}
