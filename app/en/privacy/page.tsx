import { PrivacyPolicyPage } from "../../_privacy-policy-page";
import { createSeoMetadata, seoAlternates } from "../../seo";
import { SiteFooterEn } from "../../../components/layout/SiteFooterEn";
import { SiteHeaderEn } from "../../../components/layout/SiteHeaderEn";

export const metadata = createSeoMetadata({
  title: "Privacy Policy | SERPAKOWSKI Nieruchomości",
  description: "Privacy Policy of SERPAKOWSKI Nieruchomości: information about the data controller, personal data processing, contact forms and user rights.",
  canonicalPath: "/en/privacy",
  languages: seoAlternates.privacy,
  locale: "en_US",
});

export default function PrivacyPageEn() {
  return <PrivacyPolicyPage locale="en" header={<SiteHeaderEn />} footer={<SiteFooterEn />} />;
}
