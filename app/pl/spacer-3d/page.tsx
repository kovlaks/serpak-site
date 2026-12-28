import { VirtualTourPage } from "./VirtualTourPage";
import { createVirtualTourMetadata } from "./virtual-tour-seo";

export const metadata = createVirtualTourMetadata("pl");

export default function Page() {
  return <VirtualTourPage locale="pl" />;
}
