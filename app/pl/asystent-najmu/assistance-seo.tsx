import type { Metadata } from "next";
import { createSeoMetadata } from "../../seo";
import type { AssistanceLocale } from "./assistance-copy";

const site = "https://www.serpakowski.pl";
const locales = { pl: "pl_PL", ru: "ru_RU", en: "en_US" } as const;
const alternates = {
  pl: site + "/pl/asystent-najmu",
  ru: site + "/ru/asystent-najmu",
  en: site + "/en/asystent-najmu",
  "x-default": site + "/pl/asystent-najmu",
};

const copy = {
  pl: {
    title: "Asystent Najmu: wsparcie właścicieli w Warszawie | SERPAKOWSKI",
    description: "Kontakt z najemcą, monitorowanie płatności, koordynacja drobnych napraw i terminy umowy. 5% bazowego czynszu miesięcznie, VAT w cenie.",
    imageAlt: "SERPAKOWSKI Nieruchomości, panorama Warszawy i wynajem mieszkań dla właścicieli.",
    service: "Asystent Najmu",
    serviceDescription: "Bieżące wsparcie właścicieli mieszkań w Warszawie: kontakt z najemcą, monitorowanie płatności, koordynacja drobnych napraw i przypomnienia o terminach umowy. Opcjonalna usługa za 5% miesięcznego bazowego czynszu najmu, VAT w cenie, rozliczana oddzielnie od pośrednictwa.",
    audience: "Właściciele mieszkań w Warszawie",
    offer: "Miesięczny abonament Asystenta Najmu",
  },
  ru: {
    title: "Сопровождение аренды для собственников в Варшаве | SERPAKOWSKI",
    description: "Связь с арендатором, контроль платежей, координация мелкого ремонта и напоминания. 5% базовой арендной платы в месяц, НДС включён.",
    imageAlt: "SERPAKOWSKI Nieruchomości, панорама Варшавы и услуги по сдаче квартир для собственников.",
    service: "Сопровождение аренды",
    serviceDescription: "Текущая помощь собственникам квартир в Варшаве: общение с арендатором, контроль платежей, координация мелкого ремонта и напоминания о сроках договора. Дополнительная услуга по желанию собственника за 5% месячной базовой арендной платы с НДС, оплачивается отдельно от посредничества.",
    audience: "Собственники квартир в Варшаве",
    offer: "Ежемесячная подписка на сопровождение аренды",
  },
  en: {
    title: "Rental Assistance for Landlords in Warsaw | SERPAKOWSKI",
    description: "Tenant communication, payment monitoring, minor repair coordination and agreement reminders. 5% of monthly base rent, including VAT.",
    imageAlt: "SERPAKOWSKI Nieruchomości, Warsaw skyline and letting services for landlords.",
    service: "Rental Assistance",
    serviceDescription: "Ongoing support for Warsaw apartment owners: tenant communication, payment monitoring, coordination of minor repairs and agreement reminders. Optional monthly service at 5% of monthly base rent, including VAT, charged separately from letting brokerage.",
    audience: "Apartment owners in Warsaw",
    offer: "Monthly Rental Assistance subscription",
  },
};

export function createAssistanceMetadata(locale: AssistanceLocale): Metadata {
  const language = locales[locale];
  const text = copy[locale];
  return {
    ...createSeoMetadata({
      title: text.title,
      description: text.description,
      canonicalPath: `/${locale}/asystent-najmu`,
      languages: alternates,
      locale: language,
      alternateLocale: Object.values(locales).filter(value => value !== language),
      socialImage: {
        url: site + `/social/home-${locale}.jpg`,
        width: 1200, height: 630, alt: text.imageAlt,
      },
    }),
    robots: { index: true, follow: true },
  };
}

const id = {
  agent: { "@id": site + "/#realestateagent" },
  website: { "@id": site + "/#website" },
  service: { "@id": site + "/#rental-assistance" },
  offer: { "@id": site + "/#rental-assistance-offer" },
};

export function AssistanceStructuredData({ locale }: { locale: AssistanceLocale }) {
  const pageUrl = alternates[locale];
  const text = copy[locale];
  const localized = (value: string) => ({ "@value": value, "@language": locale });
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": pageUrl + "#webpage",
        url: pageUrl, inLanguage: locale, name: text.title, description: text.description,
        isPartOf: id.website, about: [id.service, id.agent], mainEntity: id.service,
      },
      {
        "@type": "Service", ...id.service, name: localized(text.service), description: localized(text.serviceDescription),
        provider: id.agent, url: pageUrl, areaServed: { "@type": "City", name: "Warszawa" },
        audience: { "@type": "Audience", audienceType: localized(text.audience) },
        offers: id.offer,
      },
      {
        "@type": "Offer", ...id.offer, name: localized(text.offer), description: localized(text.serviceDescription),
        url: pageUrl, offeredBy: id.agent, itemOffered: id.service,
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}
