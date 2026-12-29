import { EpcPage } from "./EpcPage";
import { createEpcMetadata } from "./epc-seo";

export const metadata = createEpcMetadata("pl");

export default function Page() {
  return <EpcPage locale="pl" />;
}
