import { VirtualTourPage } from "../../pl/spacer-3d/VirtualTourPage";
import { createVirtualTourMetadata } from "../../pl/spacer-3d/virtual-tour-seo";

export const metadata = createVirtualTourMetadata("ru");

export default function Page() {
  return <VirtualTourPage locale="ru" />;
}
