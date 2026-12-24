import { SoloPage } from "../../pl/najem-solo/SoloPage";
import { createSoloMetadata } from "../../pl/najem-solo/solo-seo";

export const metadata = createSoloMetadata("ru");

export default function Page() {
  return <SoloPage locale="ru" />;
}
