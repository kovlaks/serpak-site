import { remoteLettingArticle } from './articles/remote-letting';

export const locales = ['pl', 'ru', 'en'] as const;
export type Locale = (typeof locales)[number];

export const categories = [
  'rental-market', 'preparation', 'screening', 'agreements',
  'finance', 'assistance', 'reletting', 'sales',
] as const;
export type Category = (typeof categories)[number];
export const reservedCategories: readonly Category[] = ['sales'];

export type TextBlock =
  | { kind: 'paragraph'; text: string }
  | { kind: 'heading'; text: string }
  | { kind: 'list' | 'checklist' | 'ordered-list'; items: readonly string[] }
  | { kind: 'table'; caption: string; headers: readonly string[]; rows: readonly (readonly string[])[] }
  | { kind: 'example'; title: string; text: string };

export type ServicePath = 'landlord' | 'cennik' | 'najem-solo' | 'najem-split' |
  'asystent-najmu' | 'umowa-najmu' | 'rzut-mieszkania' | 'spacer-3d' | 'swiadectwo-energetyczne';

export type ArticleBody = {
  title: string;
  description: string;
  metaTitle?: string;
  excerpt?: string;
  introHeading?: string;
  answer: string;
  introParagraphs?: readonly string[];
  citationUrls?: readonly string[];
  sections: readonly { heading: string; blocks: readonly TextBlock[] }[];
  sources?: readonly { title: string; url: string; note?: string }[];
  serviceLinks?: readonly { service: ServicePath; label: string }[];
  relatedSlugs?: readonly string[];
};

// A publication requires explicitly approved attribution and only verified dates for this
// language version. Drafts cannot appear in routes, alternates or the sitemap.
export type PublishedTranslation = ArticleBody & {
  status: 'published';
  author: { name: string; type: 'Person' | 'Organization'; url?: string };
  publishedAt?: string; // Actual publication date, when known (YYYY-MM-DD)
  reviewedAt?: string; // date of a substantive review, never a build date
};
export type Translation = PublishedTranslation | (Partial<ArticleBody> & { status: 'draft' });
export type KnowledgeArticle = {
  slug: string;
  category: Category;
  translations: Partial<Record<Locale, Translation>>;
};

// Add approved articles here (or import individual records as the catalogue grows).
// Polish is the primary version; each additional language is published independently
// only once its own translation and attribution are approved. Unknown dates are omitted.
export const articles: readonly KnowledgeArticle[] = [remoteLettingArticle];

export function knowledgePath(locale: Locale, slug?: string) {
  return `/${locale}/wiedza${slug ? `/${slug}` : ''}`;
}

function isCalendarDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function complete(translation: Translation | undefined): translation is PublishedTranslation {
  return translation?.status === 'published' &&
    Boolean(translation.title.trim() && translation.description.trim() && translation.answer.trim() &&
      translation.author.name.trim() && translation.sections.some(section => section.heading.trim() && section.blocks.length)) &&
    (!translation.publishedAt || isCalendarDate(translation.publishedAt)) &&
    (!translation.reviewedAt || isCalendarDate(translation.reviewedAt));
}

export function publishedTranslation(article: KnowledgeArticle, locale: Locale): PublishedTranslation | undefined {
  if (reservedCategories.includes(article.category) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) return;
  if (!complete(article.translations.pl)) return;
  const translation = article.translations[locale];
  return complete(translation) ? translation : undefined;
}

export function publishedArticles(locale: Locale) {
  return articles.flatMap(article => {
    const translation = publishedTranslation(article, locale);
    return translation ? [{ article, translation }] : [];
  });
}

export function findPublishedArticle(locale: Locale, slug: string) {
  return publishedArticles(locale).find(entry => entry.article.slug === slug);
}

export function articleLanguages(article: KnowledgeArticle) {
  return locales.filter(locale => publishedTranslation(article, locale));
}

export function landingLanguages() {
  return locales.filter(locale => publishedArticles(locale).length > 0);
}
