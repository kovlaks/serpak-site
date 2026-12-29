import type { Metadata } from "next";
import { createSeoMetadata } from "../../seo";
import { epcCopy } from "./epc-copy";
import { EPC_PRICES, type EpcLocale } from "./epc-pricing";

const site = "https://www.serpakowski.pl";
const slug = "swiadectwo-energetyczne";
const locales = { pl: "pl_PL", ru: "ru_RU", en: "en_US" } as const;
const alternates = {
  pl: site + "/pl/" + slug,
  ru: site + "/ru/" + slug,
  en: site + "/en/" + slug,
  "x-default": site + "/pl/" + slug,
};
const descriptions = {
  pl: { name: "Świadectwo charakterystyki energetycznej", description: "SERPAKOWSKI koordynuje zamówienie, weryfikuje dokument administracyjnie i przekazuje elektroniczny oryginał. Świadectwo sporządza i podpisuje uprawniony specjalista wpisany do centralnego rejestru. Usługa jest dostępna w całej Polsce, również bez pośrednictwa.", audience: "Właściciele nieruchomości w Polsce", imageAlt: "SERPAKOWSKI Nieruchomości, panorama Warszawy." },
  ru: { name: "Сертификат энергоэффективности", description: "SERPAKOWSKI координирует заказ, административно проверяет документ и передаёт электронный оригинал. Сертификат составляет и подписывает уполномоченный специалист, внесённый в центральный реестр. Услуга доступна по всей Польше, в том числе без посредничества.", audience: "Владельцы недвижимости в Польше", imageAlt: "SERPAKOWSKI Nieruchomości, панорама Варшавы." },
  en: { name: "Energy Performance Certificate", description: "SERPAKOWSKI coordinates the order, checks the document administratively and delivers the electronic original. An authorised specialist entered in the central register prepares and signs the certificate. Available throughout Poland, including as a standalone service.", audience: "Property owners in Poland", imageAlt: "SERPAKOWSKI Nieruchomości, Warsaw skyline." },
};

export function createEpcMetadata(locale: EpcLocale): Metadata {
  const language = locales[locale];
  const text = epcCopy[locale].metadata;
  return {
    ...createSeoMetadata({
      title: text.title,
      description: text.description,
      canonicalPath: `/${locale}/${slug}`,
      languages: alternates,
      locale: language,
      alternateLocale: Object.values(locales).filter(value => value !== language),
      socialImage: {
        url: site + `/social/home-${locale}.jpg`,
        width: 1200, height: 630, alt: descriptions[locale].imageAlt,
      },
    }),
    title: { absolute: text.title },
    robots: { index: true, follow: true },
  };
}

const id = {
  agent: { "@id": site + "/#realestateagent" },
  website: { "@id": site + "/#website" },
  service: { "@id": site + "/#energy-performance-certificate" },
};

export function EpcStructuredData({ locale }: { locale: EpcLocale }) {
  const pageUrl = alternates[locale];
  const t = epcCopy[locale];
  const text = descriptions[locale];
  const localised = (value: string) => ({ "@value": value, "@language": locale });
  const country = { "@type": "Country", name: "Poland" };
  const offers = EPC_PRICES.map(item => ({
    "@type": "Offer", "@id": site + "/#energy-performance-certificate-offer-" + item.type,
    name: localised(text.name + ": " + t.pricing[item.type]),
    description: localised(t.pricing[item.type] + ". " + t.pricing.payment + " " + t.pricing.nonstandard),
    price: item.total,
    priceCurrency: "PLN",
    priceSpecification: {
      "@type": "PriceSpecification", price: item.total, priceCurrency: "PLN", valueAddedTaxIncluded: true,
    },
    eligibleRegion: country,
    offeredBy: id.agent,
    itemOffered: id.service,
    url: pageUrl,
  }));
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": pageUrl + "#webpage",
        url: pageUrl, inLanguage: locale, name: t.metadata.title, description: t.metadata.description,
        isPartOf: id.website, about: [id.service, id.agent], mainEntity: id.service,
      },
      {
        "@type": "Service", ...id.service, name: localised(text.name),
        description: localised([text.description,t.hero.timing,t.hero.timingNote,t.delivery.paper].join(" ")),
        provider: id.agent, url: pageUrl, areaServed: country,
        audience: { "@type": "Audience", audienceType: localised(text.audience) },
        offers: offers.map(offer => ({ "@id": offer["@id"] })),
      },
      ...offers,
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}
