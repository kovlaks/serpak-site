import { createSeoMetadata, seoAlternates } from "../../seo";

type LandlordLocale = "pl" | "ru" | "en";

const site = "https://www.serpakowski.pl";
const locales = { pl: "pl_PL", ru: "ru_RU", en: "en_US" } as const;

const copy = {
  pl: {
    title: "Wynajmij swoje mieszkanie w Warszawie | SERPAKOWSKI",
    description: "Przygotujemy ofertę, przeprowadzimy prezentacje, pomożemy zweryfikować najemcę i przygotować umowę. Prowizja z VAT jednorazowo lub w 12 ratach bez odsetek.",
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
    title: "Сдать свою квартиру в Варшаве | SERPAKOWSKI",
    description: "Подготовим объявление, организуем показы, поможем проверить арендатора и оформить договор. Комиссия с НДС одним платежом или в 12 платежей без процентов.",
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
    title: "Rent Out Your Warsaw Apartment With an Agency | SERPAKOWSKI",
    description: "We prepare the listing, arrange viewings, help screen applicants and prepare the lease. Pay the commission, including VAT, in one payment or 12 interest-free instalments.",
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

export function createLandlordMetadata(locale: LandlordLocale) {
  const language = locales[locale];
  const text = copy[locale];

  return createSeoMetadata({
    title: text.title,
    description: text.description,
    canonicalPath: `/${locale}/landlord`,
    languages: seoAlternates.landlord,
    locale: language,
    alternateLocale: Object.values(locales).filter((value) => value !== language),
    socialImage: {
      url: site + `/social/home-${locale}.jpg`,
      width: 1200,
      height: 630,
      alt: text.imageAlt,
    },
  });
}

// Reuse the homepage's existing stable service and payment identities.
const id = {
  agent: { "@id": site + "/#realestateagent" },
  website: { "@id": site + "/#website" },
  service: { "@id": site + "/#landlord-letting" },
  solo: { "@id": site + "/#solo-payment" },
  split: { "@id": site + "/#split-payment" },
};

export function LandlordStructuredData({ locale }: { locale: LandlordLocale }) {
  const localeUrl = site + "/" + locale;
  const pageUrl = seoAlternates.landlord[locale];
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
        about: id.agent,
        mainEntity: id.service,
      },
      {
        "@type": "Service",
        ...id.service,
        name: localized(text.service),
        description: localized(text.serviceDescription),
        provider: id.agent,
        url: pageUrl,
        areaServed: { "@type": "City", name: "Warszawa" },
        audience: { "@type": "Audience", audienceType: localized(text.audience) },
        offers: [
          {
            "@type": "Offer",
            ...id.solo,
            name: localized(text.solo),
            description: localized(text.soloDescription),
            url: localeUrl + "/najem-solo",
            itemOffered: id.service,
          },
          {
            "@type": "Offer",
            ...id.split,
            name: localized(text.split),
            description: localized(text.splitDescription),
            url: localeUrl + "/najem-split",
            itemOffered: id.service,
          },
        ],
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}
