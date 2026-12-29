import type { Metadata } from "next";
import { createSeoMetadata } from "../../seo";

type SoloLocale = "pl" | "ru" | "en";

const site = "https://www.serpakowski.pl";
const locales = { pl: "pl_PL", ru: "ru_RU", en: "en_US" } as const;
const alternates = {
  pl: site + "/pl/najem-solo",
  ru: site + "/ru/najem-solo",
  en: site + "/en/najem-solo",
  "x-default": site + "/pl/najem-solo",
};

const copy = {
  pl: {
    title: "Najem Solo: prowizja jednorazowo, Warszawa | SERPAKOWSKI",
    description: "Pośrednictwo w wynajmie mieszkania w Warszawie. Prowizja to jeden bazowy miesięczny czynsz z VAT, płatny jednorazowo. 0 zł prowizji dla najemcy.",
    imageAlt: "SERPAKOWSKI Nieruchomości, panorama Warszawy i wynajem mieszkań dla właścicieli.",
    service: "Pośrednictwo w wynajmie mieszkań dla właścicieli",
    serviceDescription: "Pośrednictwo w wynajmie mieszkań w Warszawie: ocena czynszu, przygotowanie i promocja oferty, wybór i pomoc w weryfikacji najemcy, indywidualna umowa i przekazanie. Standardowa prowizja brutto odpowiada jednomiesięcznemu bazowemu czynszowi najmu. Płaci ją wyłącznie właściciel; najemca nie płaci prowizji agencyjnej.",
    audience: "Właściciele mieszkań",
    solo: "Najem Solo",
    soloDescription: "Jednorazowa płatność standardowej prowizji brutto w wysokości jednomiesięcznego bazowego czynszu najmu.",
    split: "Najem Split",
    splitDescription: "Ta sama standardowa prowizja brutto płatna w 12 miesięcznych ratach bez odsetek.",
  },
  ru: {
    title: "Тариф Solo: комиссия одним платежом в Варшаве | SERPAKOWSKI",
    description: "Помогаем собственникам сдать квартиру в Варшаве. Комиссия равна месячной базовой арендной плате с НДС и оплачивается одним платежом. 0 zł комиссии для арендатора.",
    imageAlt: "SERPAKOWSKI Nieruchomości, панорама Варшавы и услуги по сдаче квартир для собственников.",
    service: "Посредничество при сдаче квартир для собственников",
    serviceDescription: "Посредничество при сдаче квартир в Варшаве: оценка ставки, подготовка и продвижение объявления, подбор и помощь в проверке арендатора, индивидуальный договор и передача. Стандартная комиссия с НДС равна месячной базовой арендной плате. Платит только собственник; арендатор не платит комиссию агентству.",
    audience: "Собственники квартир",
    solo: "Тариф Solo",
    soloDescription: "Единовременная оплата стандартной комиссии с НДС в размере месячной базовой арендной платы.",
    split: "Тариф Split",
    splitDescription: "Та же стандартная комиссия с НДС, оплачиваемая 12 ежемесячными платежами без процентов.",
  },
  en: {
    title: "Solo Plan: One-Off Letting Commission in Warsaw | SERPAKOWSKI",
    description: "Let your Warsaw apartment with our agency. The commission equals one month's base rent, including VAT, and is paid once. No tenant agency commission.",
    imageAlt: "SERPAKOWSKI Nieruchomości, Warsaw skyline and letting services for landlords.",
    service: "Apartment letting brokerage for property owners",
    serviceDescription: "Apartment letting brokerage in Warsaw: rental assessment, listing preparation and promotion, tenant selection and screening assistance, a tailored rental agreement and handover. The standard agency commission equals one month's base rent. VAT is included in the commission; administrative charges, utilities and other additional expenses are excluded from its calculation. Only the landlord pays; tenants pay no agency commission.",
    audience: "Apartment owners",
    solo: "Solo Plan",
    soloDescription: "One-off payment of the standard agency commission, equal to one month's base rent. VAT is included in the commission.",
    split: "Split Plan",
    splitDescription: "The same standard commission including VAT paid in 12 interest-free monthly instalments.",
  },
};

export function createSoloMetadata(locale: SoloLocale): Metadata {
  const language = locales[locale];
  const text = copy[locale];

  return {
    ...createSeoMetadata({
      title: text.title,
      description: text.description,
      canonicalPath: `/${locale}/najem-solo`,
      languages: alternates,
      locale: language,
      alternateLocale: Object.values(locales).filter((value) => value !== language),
      socialImage: {
        url: site + `/social/home-${locale}.jpg`,
        width: 1200,
        height: 630,
        alt: text.imageAlt,
      },
    }),
    robots: { index: true, follow: true },
  };
}

// Reuse the homepage's existing stable service and payment identities.
const id = {
  agent: { "@id": site + "/#realestateagent" },
  website: { "@id": site + "/#website" },
  service: { "@id": site + "/#landlord-letting" },
  solo: { "@id": site + "/#solo-payment" },
  split: { "@id": site + "/#split-payment" },
};

export function SoloStructuredData({ locale }: { locale: SoloLocale }) {
  const localeUrl = site + "/" + locale;
  const pageUrl = alternates[locale];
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
        name: text.title,
        description: text.description,
        isPartOf: id.website,
        about: [id.service, id.agent],
        mainEntity: id.solo,
      },
      {
        "@type": "Service",
        ...id.service,
        name: localized(text.service),
        description: localized(text.serviceDescription),
        provider: id.agent,
        url: localeUrl + "/landlord",
        areaServed: { "@type": "City", name: "Warszawa" },
        audience: { "@type": "Audience", audienceType: localized(text.audience) },
        offers: [
          {
            "@type": "Offer",
            ...id.solo,
            name: localized(text.solo),
            description: localized(text.soloDescription),
            url: localeUrl + "/najem-solo",
            offeredBy: id.agent,
            itemOffered: id.service,
          },
          {
            "@type": "Offer",
            ...id.split,
            name: localized(text.split),
            description: localized(text.splitDescription),
            url: localeUrl + "/najem-split",
            offeredBy: id.agent,
            itemOffered: id.service,
          },
        ],
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}
