import { VirtualTourPage } from "../../pl/spacer-3d/VirtualTourPage";
import { createVirtualTourMetadata } from "../../pl/spacer-3d/virtual-tour-seo";

export const metadata = createVirtualTourMetadata("en");

export default function Page() {
  return <VirtualTourPage locale="en" />;
}
