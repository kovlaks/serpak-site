import { PricingPage } from "./PricingPage";
import { createPricingMetadata } from "./pricing-seo";

export const metadata = createPricingMetadata("pl");
export default function Page() { return <PricingPage locale="pl" />; }
