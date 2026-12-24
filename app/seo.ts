import type { Metadata } from "next";

const SITE_URL = "https://www.serpakowski.pl";
const SITE_NAME = "SERPAKOWSKI Nieruchomości";

type SeoLocale = "pl_PL" | "ru_RU" | "en_US";

type HreflangAlternates = {
  pl: string;
  ru: string;
  en: string;
  "x-default": string;
};

export const seoAlternates = {
  home: buildAlternates({ pl: "/pl", ru: "/ru", en: "/en", "x-default": "/pl" }),
  rent: buildAlternates({ pl: "/pl/rent", ru: "/ru/rent", en: "/en/rent", "x-default": "/pl/rent" }),
  landlord: buildAlternates({ pl: "/pl/landlord", ru: "/ru/landlord", en: "/en/landlord", "x-default": "/pl/landlord" }),
  partnership: buildAlternates({
    pl: "/pl/wspolpraca",
    ru: "/ru/wspolpraca",
    en: "/en/partnership",
    "x-default": "/pl/wspolpraca",
  }),
  privacy: buildAlternates({
    pl: "/pl/polityka-prywatnosci",
    ru: "/ru/privacy",
    en: "/en/privacy",
    "x-default": "/pl/polityka-prywatnosci",
  }),
  cookies: buildAlternates({
    pl: "/pl/polityka-cookies",
    ru: "/ru/cookies",
    en: "/en/cookies",
    "x-default": "/pl/polityka-cookies",
  }),
} satisfies Record<string, HreflangAlternates>;

// Shared by the three homepage metadata exports and homepage-specific JSON-LD.
export const homepageSeoContent = {
  pl: {
    title: "Pośrednictwo w wynajmie mieszkań w Warszawie | SERPAKOWSKI",
    description: "Pomagamy właścicielom wynająć mieszkanie w Warszawie. Prowizja jednorazowo lub w 12 ratach bez odsetek. 0 zł prowizji dla najemcy.",
  },
  ru: {
    title: "Агентство по сдаче квартир в Варшаве | SERPAKOWSKI",
    description: "Помогаем собственникам сдать квартиру в Варшаве. Комиссия одним платежом или в рассрочку на 12 месяцев без процентов. Для арендатора — 0 zł комиссии.",
  },
  en: {
    title: "Warsaw Letting Agency for Landlords | SERPAKOWSKI",
    description: "We help landlords rent out apartments in Warsaw. Pay the agency commission in one payment or 12 interest-free monthly instalments. No tenant commission.",
  },
} as const;

const homepageSeoLocales = { pl: "pl_PL", ru: "ru_RU", en: "en_US" } satisfies Record<keyof typeof homepageSeoContent, SeoLocale>;
const homepageSocialImageAlt = {
  pl: "SERPAKOWSKI Nieruchomości, panorama Warszawy i wynajem mieszkań dla właścicieli.",
  ru: "SERPAKOWSKI Nieruchomości, панорама Варшавы и услуги по сдаче квартир для собственников.",
  en: "SERPAKOWSKI Nieruchomości, Warsaw skyline and letting services for landlords.",
} satisfies Record<keyof typeof homepageSeoContent, string>;

export function createHomepageSeoMetadata(language: keyof typeof homepageSeoContent): Metadata {
  const locale = homepageSeoLocales[language];
  return createSeoMetadata({
    ...homepageSeoContent[language],
    canonicalPath: `/${language}`,
    languages: seoAlternates.home,
    locale,
    alternateLocale: Object.values(homepageSeoLocales).filter((value) => value !== locale),
    socialImage: {
      url: absoluteUrl(`/social/home-${language}.jpg`),
      width: 1200,
      height: 630,
      alt: homepageSocialImageAlt[language],
    },
  });
}

export function createSeoMetadata({
  title,
  description,
  canonicalPath,
  languages,
  locale,
  alternateLocale,
  socialImage,
}: {
  title: string;
  description: string;
  canonicalPath: string;
  languages: HreflangAlternates;
  locale: SeoLocale;
  alternateLocale?: SeoLocale[];
  socialImage?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  const canonical = absoluteUrl(canonicalPath);

  return {
    title,
    description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      type: "website",
      locale,
      ...(alternateLocale ? { alternateLocale } : {}),
      ...(socialImage ? { images: [socialImage] } : {}),
    },
    twitter: {
      card: socialImage ? "summary_large_image" : "summary",
      title,
      description,
      ...(socialImage ? { images: [{ url: socialImage.url, alt: socialImage.alt }] } : {}),
    },
  };
}

function buildAlternates(paths: Record<keyof HreflangAlternates, string>): HreflangAlternates {
  return {
    pl: absoluteUrl(paths.pl),
    ru: absoluteUrl(paths.ru),
    en: absoluteUrl(paths.en),
    "x-default": absoluteUrl(paths["x-default"]),
  };
}

function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}
