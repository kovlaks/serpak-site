import { PrivacyPolicyPage } from "../../_privacy-policy-page";
import { SiteFooter } from "../../../components/layout/SiteFooter";
import { SiteHeader } from "../../../components/layout/SiteHeader";

export const metadata = {
  title: "Политика конфиденциальности | SERPAKOWSKI Nieruchomości",
  description:
    "Политика конфиденциальности SERPAKOWSKI Nieruchomości: информация об обработке персональных данных, контактных формах, cookies и правах пользователя.",
};

export default function PrivacyPage() {
  return <PrivacyPolicyPage locale="ru" header={<SiteHeader />} footer={<SiteFooter />} />;
}
