import { notFound } from 'next/navigation';
import { KnowledgeArticlePage } from '../../../pl/wiedza/KnowledgePages';
import { articleMetadata } from '../../../pl/wiedza/knowledge-seo';
import { findPublishedArticle, publishedArticles } from '../../../pl/wiedza/knowledge-content';

const locale = 'ru' as const;
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return publishedArticles(locale).map(entry => ({ slug: entry.article.slug })); }

export async function generateMetadata({ params }: Props) {
  const entry = findPublishedArticle(locale, (await params).slug);
  if (!entry) notFound();
  return articleMetadata(locale, entry.article, entry.translation);
}

export default async function Page({ params }: Props) {
  const entry = findPublishedArticle(locale, (await params).slug);
  if (!entry) notFound();
  return <KnowledgeArticlePage locale={locale} {...entry} />;
}
