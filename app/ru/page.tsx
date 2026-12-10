import HomePageClient from "../pl/HomePageClient";
import { createSeoMetadata, seoAlternates } from "../seo";

export const metadata = createSeoMetadata({
  title: "SERPAKOWSKI Nieruchomości | Агентство недвижимости в Варшаве",
  description: "Комплексная помощь в сдаче квартир в Варшаве. Тарифы Solo и Split, комиссия в 12 платежей без процентов, 0 zł комиссии для арендатора и дополнительные услуги для собственников.",
  canonicalPath: "/ru",
  languages: seoAlternates.home,
  locale: "ru_RU",
});

export default function RuPage() {
  return <HomePageClient locale="ru" />;
}
