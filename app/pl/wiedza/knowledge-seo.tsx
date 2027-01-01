import type { Metadata } from 'next';
import type { MetadataRoute } from 'next';
import { copy } from './knowledge-copy';
import { articleLanguages, knowledgePath, landingLanguages, locales, publishedArticles, type KnowledgeArticle, type Locale, type PublishedTranslation } from './knowledge-content';

const site = 'https://www.serpakowski.pl';
const brand = 'SERPAKOWSKI Nieruchomości';
const ogLocale = { pl: 'pl_PL', ru: 'ru_RU', en: 'en_US' } as const;
const url = (locale: Locale, slug?: string) => site + knowledgePath(locale, slug);

function alternates(locale: Locale, languages: readonly Locale[], slug?: string) {
  const available: Record<string, string> = Object.fromEntries(languages.map(language => [language, url(language, slug)]));
  if (languages.includes('pl')) available['x-default'] = url('pl', slug);
  return { canonical: url(locale, slug), ...(languages.length ? { languages: available } : {}) };
}

export function knowledgeMetadata(locale: Locale): Metadata {
  const available = landingLanguages();
  const text = copy[locale];
  const title = `${text.title} | ${brand}`;
  return {
    title, description: text.description,
    alternates: alternates(locale, available.includes(locale) ? available : []),
    robots: { index: available.includes(locale), follow: true },
    openGraph: { type: 'website', title, description: text.description, url: url(locale), siteName: brand, locale: ogLocale[locale] },
    twitter: { card: 'summary', title, description: text.description },
  };
}

export function articleMetadata(locale: Locale, article: KnowledgeArticle, translation: PublishedTranslation): Metadata {
  const title = translation.metaTitle ?? `${translation.title} | ${brand}`;
  const description = translation.description;
  const modified = reviewedAfterPublication(translation);
  return {
    title, description,
    alternates: alternates(locale, articleLanguages(article), article.slug),
    robots: { index: true, follow: true },
    openGraph: {
      type: 'article', title, description, url: url(locale, article.slug),
      siteName: brand, locale: ogLocale[locale], alternateLocale: articleLanguages(article).filter(language => language !== locale).map(language => ogLocale[language]),
      ...(translation.publishedAt ? { publishedTime: translation.publishedAt } : {}),
      ...(modified ? { modifiedTime: modified } : {}),
    },
    twitter: { card: 'summary', title, description },
  };
}

function reviewedAfterPublication(translation: PublishedTranslation) {
  return translation.publishedAt && translation.reviewedAt && translation.reviewedAt >= translation.publishedAt ? translation.reviewedAt : undefined;
}

export function ArticleStructuredData({ locale, article, translation }: { locale: Locale; article: KnowledgeArticle; translation: PublishedTranslation }) {
  const articleUrl = url(locale, article.slug);
  const modified = reviewedAfterPublication(translation);
  const citations = [...new Set([...(translation.citationUrls ?? []), ...(translation.sources ?? []).map(source => source.url)])];
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article', '@id': `${articleUrl}#article`, url: articleUrl, mainEntityOfPage: articleUrl,
        headline: translation.title, description: translation.description, inLanguage: locale,
        articleSection: copy[locale].categories[article.category],
        author: { '@type': translation.author.type, name: translation.author.name, ...(translation.author.url ? { url: translation.author.url } : {}) },
        publisher: { '@id': `${site}/#realestateagent` },
        ...(translation.publishedAt ? { datePublished: translation.publishedAt } : {}),
        ...(modified ? { dateModified: modified } : {}),
        ...(citations.length ? { citation: citations } : {}),
      },
      {
        '@type': 'BreadcrumbList', '@id': `${articleUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: copy[locale].home, item: `${site}/${locale}` },
          { '@type': 'ListItem', position: 2, name: copy[locale].title, item: url(locale) },
          { '@type': 'ListItem', position: 3, name: translation.title, item: articleUrl },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }} />;
}

// Only published translations and populated landing pages belong in the sitemap.
export function knowledgeSitemapEntries(): MetadataRoute.Sitemap {
  return locales.flatMap(locale => {
    const entries = publishedArticles(locale);
    if (!entries.length) return [];
    return [
      { url: url(locale) },
      ...entries.map(({ article, translation }) => {
        const lastModified = reviewedAfterPublication(translation) ?? translation.publishedAt;
        return { url: url(locale, article.slug), ...(lastModified ? { lastModified } : {}) };
      }),
    ];
  });
}
