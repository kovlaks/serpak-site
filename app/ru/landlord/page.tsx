import { LandlordPage } from "../../pl/landlord/LandlordPage";
import { createLandlordMetadata } from "../../pl/landlord/landlord-seo";

export const metadata = createLandlordMetadata("ru");

export default function Page() {
  return <LandlordPage locale="ru" />;
}
