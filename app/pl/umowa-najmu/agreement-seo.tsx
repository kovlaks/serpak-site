import type { Metadata } from "next";
import { createSeoMetadata } from "../../seo";
import type { AgreementLocale } from "./agreement-copy";

const site = "https://www.serpakowski.pl";
const locales = { pl: "pl_PL", ru: "ru_RU", en: "en_US" } as const;
const alternates = {
  pl: site + "/pl/umowa-najmu",
  ru: site + "/ru/umowa-najmu",
  en: site + "/en/umowa-najmu",
  "x-default": site + "/pl/umowa-najmu",
};

const copy = {
  pl: {
    title: "Indywidualna umowa najmu mieszkania w Warszawie | SERPAKOWSKI",
    description: "Przygotujemy indywidualny projekt umowy najmu mieszkania. 200 zł + 5% miesięcznego bazowego czynszu, VAT w cenie. Dwie rundy poprawek.",
    imageAlt: "SERPAKOWSKI Nieruchomości, panorama Warszawy i wynajem mieszkań dla właścicieli.",
    service: "Indywidualna umowa najmu",
    serviceDescription: "Indywidualny projekt zwykłej umowy najmu mieszkania dla właścicieli w Warszawie. Samodzielna jednorazowa opłata 200 zł + 5% miesięcznego bazowego czynszu najmu, VAT w cenie, bez opłat administracyjnych, mediów i innych dodatkowych kosztów w podstawie obliczenia. 50% przed rozpoczęciem pracy i 50% po przygotowaniu projektu. Przygotowanie jest już wliczone w Najem Solo i Najem Split.",
    audience: "Właściciele mieszkań w Warszawie",
    offer: "Samodzielne przygotowanie indywidualnej umowy najmu",
  },
  ru: {
    title: "Индивидуальный договор аренды квартиры в Варшаве | SERPAKOWSKI",
    description: "Подготовим индивидуальный договор аренды квартиры. Стоимость 200 zł + 5% месячной базовой арендной платы. НДС и два раунда правок включены.",
    imageAlt: "SERPAKOWSKI Nieruchomości, панорама Варшавы и услуги по сдаче квартир для собственников.",
    service: "Индивидуальный договор аренды",
    serviceDescription: "Индивидуальный проект обычного договора аренды квартиры для собственников в Варшаве. Разовая стоимость отдельной услуги 200 zł + 5% месячной базовой арендной платы, НДС включён, административные, коммунальные и другие дополнительные расходы исключены из базы расчёта. 50% перед началом работы и 50% после подготовки проекта. Подготовка уже включена в тарифы Solo и Split.",
    audience: "Собственники квартир в Варшаве",
    offer: "Отдельная подготовка индивидуального договора аренды",
  },
  en: {
    title: "Tailored Rental Agreement for Warsaw Landlords | SERPAKOWSKI",
    description: "A tailored rental agreement for Warsaw landlords. One-off fee of PLN 200 plus 5% of monthly base rent, including VAT and two rounds of revisions.",
    imageAlt: "SERPAKOWSKI Nieruchomości, Warsaw skyline and letting services for landlords.",
    service: "Tailored Rental Agreement",
    serviceDescription: "Tailored ordinary residential tenancy agreement draft for Warsaw apartment owners. One-off standalone service fee of PLN 200 plus 5% of one month's base rent, including VAT, excluding administrative charges, utilities and other additional costs from the calculation base. 50% before preparation begins and 50% after the draft is prepared. Agreement preparation is already included in Solo and Split brokerage.",
    audience: "Apartment owners in Warsaw",
    offer: "Standalone tailored rental agreement preparation",
  },
};

export function createAgreementMetadata(locale: AgreementLocale): Metadata {
  const language = locales[locale];
  const text = copy[locale];
  return {
    ...createSeoMetadata({
      title: text.title,
      description: text.description,
      canonicalPath: `/${locale}/umowa-najmu`,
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
  service: { "@id": site + "/#rental-agreement-preparation" },
  offer: { "@id": site + "/#rental-agreement-preparation-offer" },
};

export function AgreementStructuredData({ locale }: { locale: AgreementLocale }) {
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
