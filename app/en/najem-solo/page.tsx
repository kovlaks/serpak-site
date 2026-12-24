import { SoloPage } from "../../pl/najem-solo/SoloPage";
import { createSoloMetadata } from "../../pl/najem-solo/solo-seo";

export const metadata = createSoloMetadata("en");

export default function Page() {
  return <SoloPage locale="en" />;
}
