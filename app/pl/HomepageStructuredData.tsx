import { homepageSeoContent } from "../seo";

const site = "https://www.serpakowski.pl";
const id = {
  agent: { "@id": site + "/#realestateagent" },
  website: { "@id": site + "/#website" },
  service: { "@id": site + "/#landlord-letting" },
  solo: { "@id": site + "/#solo-payment" },
  split: { "@id": site + "/#split-payment" },
};

const copy = {
  pl: {
    name: "Pośrednictwo w wynajmie mieszkań dla właścicieli",
    description: "Pomoc właścicielom w wynajmie mieszkań w Warszawie: przygotowanie oferty, wybór najemcy, umowa i przekazanie. Standardowa prowizja brutto odpowiada jednomiesięcznemu bazowemu czynszowi najmu. Prowizję płaci wyłącznie właściciel; najemca nie płaci prowizji agencyjnej.",
    audience: "Właściciele mieszkań",
    solo: "Najem Solo",
    soloDescription: "Jednorazowa płatność standardowej prowizji brutto w wysokości jednomiesięcznego bazowego czynszu najmu.",
    split: "Najem Split",
    splitDescription: "Ta sama standardowa prowizja brutto płatna w 12 miesięcznych ratach bez odsetek.",
  },
  ru: {
    name: "Посредничество при сдаче квартир для собственников",
    description: "Помощь собственникам в сдаче квартир в Варшаве: подготовка объявления, подбор арендатора, договор и передача. Стандартная комиссия с НДС равна месячной базовой арендной плате. Комиссию оплачивает только собственник; арендатор не платит комиссию агентству.",
    audience: "Собственники квартир",
    solo: "Тариф Solo",
    soloDescription: "Единовременная оплата стандартной комиссии с НДС в размере месячной базовой арендной платы.",
    split: "Тариф Split",
    splitDescription: "Та же стандартная комиссия с НДС, оплачиваемая 12 ежемесячными платежами без процентов.",
  },
  en: {
    name: "Apartment letting brokerage for property owners",
    description: "Apartment letting support for landlords in Warsaw: listing preparation, tenant selection, rental agreement and handover. The standard agency commission equals one month's base rent. VAT is included in the commission; administrative charges, utilities and other additional expenses are excluded from its calculation. The landlord alone pays the agency commission; tenants pay no agency commission.",
    audience: "Apartment owners",
    solo: "Solo Plan",
    soloDescription: "One-off payment of the standard agency commission, equal to one month's base rent. VAT is included in the commission.",
    split: "Split Plan",
    splitDescription: "The same standard commission including VAT paid in 12 interest-free monthly instalments.",
  },
};

export default function HomepageStructuredData({ locale }: { locale: keyof typeof copy }) {
  const pageUrl = site + "/" + locale;
  const text = copy[locale];
  const localized = (value: string) => ({ "@value": value, "@language": locale });
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl + "#webpage",
        url: pageUrl,
        inLanguage: locale,
        name: homepageSeoContent[locale].title,
        description: homepageSeoContent[locale].description,
        isPartOf: id.website,
        about: id.agent,
        mainEntity: id.service,
      },
      {
        "@type": "Service",
        ...id.service,
        name: localized(text.name),
        description: localized(text.description),
        provider: id.agent,
        areaServed: { "@type": "City", name: "Warszawa" },
        audience: { "@type": "Audience", audienceType: localized(text.audience) },
        url: pageUrl + "/landlord",
        offers: [
          {
            "@type": "Offer",
            ...id.solo,
            name: localized(text.solo),
            description: localized(text.soloDescription),
            url: pageUrl + "/najem-solo",
            itemOffered: id.service,
          },
          {
            "@type": "Offer",
            ...id.split,
            name: localized(text.split),
            description: localized(text.splitDescription),
            url: pageUrl + "/najem-split",
            itemOffered: id.service,
          },
        ],
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}
