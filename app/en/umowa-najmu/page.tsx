import { AgreementPage } from "../../pl/umowa-najmu/AgreementPage";
import { createAgreementMetadata } from "../../pl/umowa-najmu/agreement-seo";

export const metadata = createAgreementMetadata("en");

export default function Page() {
  return <AgreementPage locale="en" />;
}
