import { EpcPage } from "../../pl/swiadectwo-energetyczne/EpcPage";
import { createEpcMetadata } from "../../pl/swiadectwo-energetyczne/epc-seo";

export const metadata = createEpcMetadata("ru");

export default function Page() {
  return <EpcPage locale="ru" />;
}
