import { LandlordPage } from "../../pl/landlord/LandlordPage";
import { createLandlordMetadata } from "../../pl/landlord/landlord-seo";

export const metadata = createLandlordMetadata("en");

export default function Page() {
  return <LandlordPage locale="en" />;
}
