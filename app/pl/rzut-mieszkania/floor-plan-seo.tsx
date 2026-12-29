import type { Metadata } from "next";
import { createSeoMetadata } from "../../seo";
import { floorPlanCopy } from "./floor-plan-copy";
import { floorPlanImage } from "./floor-plan-image";
import { floorPlanBrackets, bracketLabel, formatPrice, type FloorPlanLocale } from "./floor-plan-pricing";

const site = "https://www.serpakowski.pl";
const locales = { pl: "pl_PL", ru: "ru_RU", en: "en_US" } as const;
const alternates = {
  pl: site + "/pl/rzut-mieszkania",
  ru: site + "/ru/rzut-mieszkania",
  en: site + "/en/rzut-mieszkania",
  "x-default": site + "/pl/rzut-mieszkania",
};
const min = floorPlanBrackets[0].price;
const copy = {
  pl: {
    title: `Rzut mieszkania 2D w Warszawie od ${min} zł | SERPAKOWSKI`,
    description: `Rzut 2D mieszkania lub domu do ogłoszenia sprzedaży i wynajmu. Od ${min} zł z VAT. Dojazd i pomiary w Warszawie w cenie. Realizacja do 3 dni roboczych od pomiarów.`,
    imageAlt: "SERPAKOWSKI Nieruchomości, panorama Warszawy i wynajem mieszkań dla właścicieli.",
    service: "Rzut mieszkania 2D do ogłoszenia",
    serviceDescription: "Samodzielna usługa przygotowania marketingowego rzutu 2D mieszkania lub domu do ogłoszenia sprzedaży lub wynajmu. Wizyta i pomiary na terenie Warszawy oraz przygotowanie rzutu w cenie. Do 3 dni roboczych od zakończenia pomiarów, JPG, PNG i PDF, dwie rundy poprawek w uzgodnionym zakresie.",
    audience: "Właściciele nieruchomości, agenci i biura nieruchomości",
    offer: "Rzut 2D zamawiany osobno",
  },
  ru: {
    title: `2D-план квартиры в Варшаве от ${min} zł | SERPAKOWSKI`,
    description: `2D-план квартиры или дома для объявления об аренде и продаже. От ${min} zł с НДС. Выезд и замеры в Варшаве включены. Изготовление до 3 рабочих дней после замеров.`,
    imageAlt: "SERPAKOWSKI Nieruchomości, панорама Варшавы и услуги по сдаче квартир для собственников.",
    service: "2D-план квартиры для объявления",
    serviceDescription: "Самостоятельная услуга изготовления маркетингового 2D-плана квартиры или дома для объявления об аренде или продаже. Выезд и замеры в Варшаве и изготовление плана включены. До 3 рабочих дней после завершения замеров, JPG, PNG и PDF, два раунда правок в согласованном объёме.",
    audience: "Собственники недвижимости, агенты и агентства",
    offer: "Отдельное изготовление 2D-плана",
  },
  en: {
    title: `2D Floor Plans in Warsaw from PLN ${min} | SERPAKOWSKI`,
    description: `2D floor plans for rental and sale listings from PLN ${min} including VAT. Warsaw visits and measurements included. Ready within 3 business days of measurement.`,
    imageAlt: "SERPAKOWSKI Nieruchomości, Warsaw skyline and letting services for landlords.",
    service: "2D Floor Plan for Property Listings",
    serviceDescription: "Standalone marketing floor plan preparation for rental and sale listings of apartments and houses. Warsaw property visits, measurements and preparation included. Up to 3 business days after completing measurements, JPG, PNG and PDF, two rounds of corrections within the agreed scope.",
    audience: "Property owners, real estate agents and agencies",
    offer: "Standalone 2D floor plan preparation",
  },
};

export function createFloorPlanMetadata(locale: FloorPlanLocale): Metadata {
  const language = locales[locale];
  const text = copy[locale];
  return {
    ...createSeoMetadata({
      title: text.title,
      description: text.description,
      canonicalPath: `/${locale}/rzut-mieszkania`,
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
  service: { "@id": site + "/#floor-plan-2d" },
  offer: { "@id": site + "/#floor-plan-2d-offer" },
  image: { "@id": site + floorPlanImage.src + "#image" },
};

export function FloorPlanStructuredData({ locale }: { locale: FloorPlanLocale }) {
  const pageUrl = alternates[locale];
  const text = copy[locale];
  const t = floorPlanCopy[locale];
  const localized = (value: string) => ({ "@value": value, "@language": locale });
  const individual = `${t.calculator.individualExplanation} ${t.calculator.outside}`;
  // Every standard bracket has its own Offer with precise, localised area conditions.
  // The overarching offer is descriptive, not a fixed fee or absolute upper price.
  const brackets = floorPlanBrackets.map((bracket,i) => ({
    "@type": "Offer", "@id": id.offer["@id"] + "-" + bracket.upper,
    name: localized(`${text.offer}: ${bracketLabel(i, locale)}`),
    description: localized(`${bracketLabel(i, locale)}. ${formatPrice(bracket.price,locale)}. ${t.calculator.vat} ${t.calculator.included} ${t.calculator.outside}`),
    price: bracket.price, priceCurrency: "PLN",
    priceSpecification: { "@type": "PriceSpecification", price: bracket.price, priceCurrency: "PLN", valueAddedTaxIncluded: true },
    url: pageUrl, offeredBy: id.agent, itemOffered: id.service,
    eligibleRegion: { "@type": "City", name: "Warszawa" },
  }));
  const description = [text.serviceDescription, t.calculator.floors, t.calculator.areaRule, t.calculator.paymentTerms, t.calculator.refund, individual, t.comparison.brokerage].join(" ");
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": pageUrl + "#webpage",
        url: pageUrl, inLanguage: locale, name: text.title, description: text.description,
        isPartOf: id.website, about: [id.service, id.agent], mainEntity: id.service, primaryImageOfPage: id.image,
      },
      {
        "@type": "Service", ...id.service, name: localized(text.service), description: localized(description),
        provider: id.agent, url: pageUrl, areaServed: { "@type": "City", name: "Warszawa" },
        audience: { "@type": "Audience", audienceType: localized(text.audience) },
        image: id.image, offers: [id.offer, ...brackets.map(b => ({ "@id": b["@id"] }))],
      },
      {
        "@type": "Offer", ...id.offer, name: localized(text.offer),
        description: localized(`${t.hero.price}. ${t.calculator.tableCaption} ${floorPlanBrackets.map((b,i) => `${bracketLabel(i,locale)}: ${formatPrice(b.price,locale)}`).join("; ")}. ${t.calculator.included} ${individual} ${t.calculator.paymentTerms} ${t.calculator.refund}`),
        url: pageUrl, offeredBy: id.agent, itemOffered: id.service,
      },
      ...brackets,
      {
        "@type": "ImageObject", ...id.image, contentUrl: site + floorPlanImage.src,
        width: floorPlanImage.width, height: floorPlanImage.height,
        caption: localized(t.example.caption), description: localized(t.example.alt),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}
