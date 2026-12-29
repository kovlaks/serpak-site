import { PricingPage } from "../../pl/cennik/PricingPage";
import { createPricingMetadata } from "../../pl/cennik/pricing-seo";

export const metadata = createPricingMetadata("en");
export default function Page() { return <PricingPage locale="en" />; }
