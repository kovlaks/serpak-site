import { AgreementPage } from "./AgreementPage";
import { createAgreementMetadata } from "./agreement-seo";

export const metadata = createAgreementMetadata("pl");

export default function Page() {
  return <AgreementPage locale="pl" />;
}
