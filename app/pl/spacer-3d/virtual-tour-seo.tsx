import type { Metadata } from "next";
import { createSeoMetadata } from "../../seo";
import { virtualTourCopy } from "./virtual-tour-copy";
import { virtualTourBrackets, bracketLabel, formatPrice, type VirtualTourLocale } from "./virtual-tour-pricing";

const site = "https://www.serpakowski.pl";
const locales = { pl: "pl_PL", ru: "ru_RU", en: "en_US" } as const;
const alternates = {
  pl: site + "/pl/spacer-3d",
  ru: site + "/ru/spacer-3d",
  en: site + "/en/spacer-3d",
  "x-default": site + "/pl/spacer-3d",
};
const min = virtualTourBrackets[0].price;
const copy = {
  pl: {
    title: `Wirtualny spacer 3D Warszawa od ${min} zł z VAT | SERPAKOWSKI`,
    description: `Wirtualne spacery 3D po mieszkaniach i domach w Warszawie od ${min} zł z VAT. Sprawdź cenę według powierzchni. Dojazd w Warszawie w cenie.`,
    imageAlt: "SERPAKOWSKI Nieruchomości, panorama Warszawy i wynajem mieszkań dla właścicieli.",
    service: "Wirtualny spacer 3D nieruchomości",
    serviceDescription: "Interaktywna prezentacja wnętrza mieszkania lub domu w ogłoszeniach sprzedaży lub wynajmu. Dostępna bez pośrednictwa.",
    audience: "Właściciele nieruchomości mieszkalnych, agenci i biura nieruchomości",
    offer: "Wirtualny spacer 3D zamawiany osobno",
  },
  ru: {
    title: `Виртуальный тур 3D в Варшаве от ${min} zł с НДС | SERPAKOWSKI`,
    description: `Виртуальные туры 3D по квартирам и домам в Варшаве от ${min} zł с НДС. Рассчитайте стоимость по площади. Выезд по Варшаве включён.`,
    imageAlt: "SERPAKOWSKI Nieruchomości, панорама Варшавы и услуги по сдаче квартир для собственников.",
    service: "Виртуальный тур 3D по недвижимости",
    serviceDescription: "Интерактивная презентация интерьера квартиры или дома для объявления об аренде или продаже. Доступна без посредничества.",
    audience: "Собственники жилой недвижимости, агенты и агентства",
    offer: "Виртуальный тур 3D как отдельная услуга",
  },
  en: {
    title: `3D Virtual Tours in Warsaw from PLN ${min} incl. VAT | SERPAKOWSKI`,
    description: `3D virtual tours of flats and houses in Warsaw from PLN ${min} including VAT. Calculate your price by property area. Travel within Warsaw included.`,
    imageAlt: "SERPAKOWSKI Nieruchomości, Warsaw skyline and letting services for landlords.",
    service: "3D Virtual Property Tour",
    serviceDescription: "Interactive presentation of the interior of a flat or house for rental or sale listings. Available without brokerage.",
    audience: "Residential property owners, real estate agents and agencies",
    offer: "Standalone 3D virtual tour",
  },
};

export function createVirtualTourMetadata(locale: VirtualTourLocale): Metadata {
  const language = locales[locale];
  const text = copy[locale];
  return {
    ...createSeoMetadata({
      title: text.title,
      description: text.description,
      canonicalPath: `/${locale}/spacer-3d`,
      languages: alternates,
      locale: language,
      alternateLocale: Object.values(locales).filter(value => value !== language),
      socialImage: {
        url: site + `/social/home-${locale}.jpg`,
        width: 1200, height: 630, alt: text.imageAlt,
      },
    }),
    title: { absolute: text.title },
    robots: { index: true, follow: true },
  };
}

const id = {
  agent: { "@id": site + "/#realestateagent" },
  website: { "@id": site + "/#website" },
  service: { "@id": site + "/#virtual-tour-3d" },
  offer: { "@id": site + "/#virtual-tour-3d-offer" },
};

export function VirtualTourStructuredData({ locale }: { locale: VirtualTourLocale }) {
  const pageUrl = alternates[locale];
  const text = copy[locale];
  const t = virtualTourCopy[locale];
  const localized = (value: string) => ({ "@value": value, "@language": locale });
  const individual = `${t.calculator.individualExplanation} ${t.calculator.outside}`;
  // Every standard bracket has its own Offer with precise, localised area conditions.
  // The overarching offer is descriptive, not a fixed fee or absolute upper price.
  const brackets = virtualTourBrackets.map((bracket,i) => ({
    "@type": "Offer", "@id": id.offer["@id"] + "-" + bracket.upper,
    name: localized(`${text.offer}: ${bracketLabel(i, locale)}`),
    description: localized(`${bracketLabel(i, locale)}. ${formatPrice(bracket.price,locale)}. ${t.calculator.vat} ${t.calculator.included} ${t.calculator.outside}`),
    price: bracket.price, priceCurrency: "PLN",
    priceSpecification: { "@type": "PriceSpecification", price: bracket.price, priceCurrency: "PLN", valueAddedTaxIncluded: true },
    url: pageUrl, offeredBy: id.agent, itemOffered: id.service,
    eligibleRegion: { "@type": "City", name: "Warszawa" },
  }));
  const description = [text.serviceDescription, t.calculator.vat, t.calculator.included, t.calculator.floors, t.calculator.areaRule, t.access.text, t.access.portals, t.calculator.paymentTerms, t.calculator.refund, individual, t.comparison.brokerage].join(" ");
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": pageUrl + "#webpage",
        url: pageUrl, inLanguage: locale, name: text.title, description: text.description,
        isPartOf: id.website, about: [id.service, id.agent], mainEntity: id.service,
      },
      {
        "@type": "Service", ...id.service, name: localized(text.service), description: localized(description),
        provider: id.agent, url: pageUrl, areaServed: { "@type": "City", name: "Warszawa" },
        audience: { "@type": "Audience", audienceType: localized(text.audience) },
        offers: [id.offer, ...brackets.map(b => ({ "@id": b["@id"] }))],
      },
      {
        "@type": "Offer", ...id.offer, name: localized(text.offer),
        description: localized(`${t.hero.price}. ${t.calculator.tableCaption} ${virtualTourBrackets.map((b,i) => `${bracketLabel(i,locale)}: ${formatPrice(b.price,locale)}`).join("; ")}. ${t.calculator.included} ${individual} ${t.calculator.paymentTerms} ${t.calculator.refund}`),
        url: pageUrl, offeredBy: id.agent, itemOffered: id.service,
      },
      ...brackets,
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}
