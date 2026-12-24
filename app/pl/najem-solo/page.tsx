import { SoloPage } from "./SoloPage";
import { createSoloMetadata } from "./solo-seo";

export const metadata = createSoloMetadata("pl");

export default function Page() {
  return <SoloPage locale="pl" />;
}
