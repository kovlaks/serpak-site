import type { ReactNode } from 'react';
import { SiteFooterPl } from '../../../components/layout/SiteFooterPl';
import { SiteFooterEn } from '../../../components/layout/SiteFooterEn';
import homeStyles from '../home.module.css';
import { copy, languageNames } from './knowledge-copy';
import { articleLanguages, categories, findPublishedArticle, knowledgePath, locales, publishedArticles, type KnowledgeArticle, type Locale, type PublishedTranslation, type TextBlock } from './knowledge-content';
import { ArticleStructuredData } from './knowledge-seo';

const link = 'font-semibold text-amber-100 underline decoration-amber-200/60 underline-offset-4 hover:text-white [overflow-wrap:anywhere]';
const panel = 'min-w-0 rounded-3xl bg-[#123746] p-5 ring-1 ring-white/10 sm:p-8';
const heading = 'break-words font-serif text-2xl leading-tight text-white sm:text-3xl';
const body = 'min-w-0 leading-relaxed text-neutral-200/90 [overflow-wrap:anywhere]';

function KnowledgeShell({ locale, children, slug, languages = locales }: {
  locale: Locale; children: ReactNode; slug?: string; languages?: readonly Locale[];
}) {
  return <div lang={locale} className={homeStyles.home}>
    <header className="border-b border-white/10 bg-[#0A2530]/40">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <a href={`/${locale}`} className="flex min-w-0 items-center gap-3 text-white">
          <img src="/logo-header.png" alt="" width={44} height={44} className="h-11 w-11 shrink-0 rounded-full object-cover" />
          <span className="min-w-0 font-serif text-lg leading-tight sm:text-xl">SERPAKOWSKI Nieruchomości</span>
        </a>
        <nav aria-label={copy[locale].languages} className="flex flex-wrap gap-2 text-sm">
          {languages.map(language => <a key={language} href={knowledgePath(language, slug)} lang={language} hrefLang={language}
            aria-current={language === locale ? 'page' : undefined}
            className={`inline-flex min-h-11 items-center rounded-xl px-3 ${language === locale ? 'bg-amber-300/15 font-semibold text-amber-100 ring-1 ring-amber-200/40' : 'text-neutral-200 hover:bg-white/10 hover:text-white'}`}>{languageNames[language]}</a>)}
        </nav>
      </div>
    </header>
    <main className="mx-auto min-w-0 max-w-5xl space-y-8 px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8">{children}</main>
    {locale === 'en' ? <SiteFooterEn /> : <SiteFooterPl locale={locale} />}
  </div>;
}

function Breadcrumbs({ locale, title }: { locale: Locale; title?: string }) {
  const t = copy[locale];
  return <nav aria-label={t.breadcrumbs} className="text-sm text-neutral-200/90">
    <ol className="flex flex-wrap gap-x-3 gap-y-2">
      <li><a href={`/${locale}`} className={link}>{t.home}</a></li>
      <li className="flex min-w-0 items-baseline gap-3"><span aria-hidden="true">/</span>{title ? <a href={knowledgePath(locale)} className={link}>{t.title}</a> : <span aria-current="page">{t.title}</span>}</li>
      {title && <li className="flex min-w-0 items-baseline gap-3"><span aria-hidden="true">/</span><span aria-current="page" className="[overflow-wrap:anywhere]">{title}</span></li>}
    </ol>
  </nav>;
}

export function KnowledgeLanding({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const entries = publishedArticles(locale);
  return <KnowledgeShell locale={locale}>
    <Breadcrumbs locale={locale} />
    <section className={`${panel} space-y-3`}>
      <h1 className="font-serif text-3xl leading-tight text-white sm:text-5xl">{t.title}</h1>
      <p className={body}>{t.description}</p>
      {!entries.length && <p className={body}>{t.empty}</p>}
      <a href={`/${locale}/landlord`} className={`inline-flex min-h-11 items-center ${link}`}>{t.landlord}</a>
    </section>
    {categories.map(category => {
      const group = entries.filter(entry => entry.article.category === category);
      if (!group.length) return null;
      return <section key={category} className="space-y-4">
        <h2 className={heading}>{t.categories[category]}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {group.map(({ article, translation }) => <article key={article.slug} className={`${panel} space-y-3`}>
            <h3 className="font-serif text-xl text-white"><a href={knowledgePath(locale, article.slug)} className={link}>{translation.title}</a></h3>
            <p className={body}>{translation.excerpt ?? translation.description}</p>
          </article>)}
        </div>
      </section>;
    })}
  </KnowledgeShell>;
}

// Only the limited inline syntax used in reviewed editorial copy is supported.
// Links are real server-rendered anchors with relative site paths or HTTPS URLs.
function InlineText({ text }: { text: string }) {
  const pattern = /\[([^\]\n]+)\]\((https:\/\/[^\s)]+|\/(?!\/)[^\s)]+)\)|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*/g;
  const nodes: ReactNode[] = [];
  let cursor = 0;
  for (const match of text.matchAll(pattern)) {
    const offset = match.index ?? 0;
    if (offset > cursor) nodes.push(text.slice(cursor, offset));
    if (match[1]) nodes.push(<a key={offset} className={link} href={match[2]}>{match[1]}</a>);
    else if (match[3]) nodes.push(<strong key={offset} className="font-semibold text-white">{match[3]}</strong>);
    else nodes.push(<em key={offset}>{match[4]}</em>);
    cursor = offset + match[0].length;
  }
  if (cursor < text.length) nodes.push(text.slice(cursor));
  return <>{nodes}</>;
}

function ContentBlock({ block }: { block: TextBlock }) {
  switch (block.kind) {
    case 'paragraph': return <p className={body}><InlineText text={block.text} /></p>;
    case 'heading': return <h3 className="font-serif text-xl leading-tight text-white [overflow-wrap:anywhere]">{block.text}</h3>;
    case 'ordered-list': return block.items.length ? <ol className={`list-decimal space-y-3 pl-5 marker:text-amber-300 ${body}`}>
      {block.items.map((item, index) => <li key={index}><InlineText text={item} /></li>)}
    </ol> : null;
    case 'list':
    case 'checklist': return block.items.length ? <ul className={`space-y-2 pl-5 ${block.kind === 'checklist' ? 'list-["✓_"]' : 'list-disc'} marker:text-amber-300 ${body}`}>
      {block.items.map((item, index) => <li key={index}><InlineText text={item} /></li>)}
    </ul> : null;
    case 'example': return <aside className="min-w-0 space-y-2 rounded-2xl bg-[#0A2530] p-4 ring-1 ring-white/10"><p className="font-semibold text-amber-100">{block.title}</p><p className={body}><InlineText text={block.text} /></p></aside>;
    case 'table': return block.headers.length && block.rows.length ? <div className="min-w-0 overflow-x-auto rounded-2xl bg-[#0A2530] ring-1 ring-white/10" role="region" aria-label={block.caption} tabIndex={0}>
      <table className="w-full min-w-[22rem] text-left text-sm leading-relaxed sm:text-base">
        <caption className="px-3 py-3 text-left font-semibold text-amber-100">{block.caption}</caption>
        <thead className="bg-white/5 text-amber-100"><tr>{block.headers.map((value, index) => <th key={index} scope="col" className="border-b border-white/10 px-3 py-3">{value}</th>)}</tr></thead>
        <tbody>{block.rows.map((row, i) => <tr key={i}>{row.map((value, j) => j === 0 ? <th key={j} scope="row" className="border-b border-white/10 px-3 py-3 text-white">{value}</th> : <td key={j} className="border-b border-white/10 px-3 py-3 text-neutral-200">{value}</td>)}</tr>)}</tbody>
      </table>
    </div> : null;
  }
}

function formatDate(value: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`));
}

export function KnowledgeArticlePage({ locale, article, translation }: { locale: Locale; article: KnowledgeArticle; translation: PublishedTranslation }) {
  const t = copy[locale];
  const related = Array.from(new Set(translation.relatedSlugs ?? [])).filter(slug => slug !== article.slug).flatMap(slug => {
    const entry = findPublishedArticle(locale, slug);
    return entry ? [entry] : [];
  });
  return <KnowledgeShell locale={locale} slug={article.slug} languages={articleLanguages(article)}>
    <ArticleStructuredData locale={locale} article={article} translation={translation} />
    <Breadcrumbs locale={locale} title={translation.title} />
    <article className="min-w-0 space-y-8">
      <header className={`${panel} space-y-4`}>
        <p className="text-sm font-semibold text-amber-200">{t.categories[article.category]}</p>
        <h1 className="font-serif text-3xl leading-tight text-white [overflow-wrap:anywhere] sm:text-5xl">{translation.title}</h1>
        {translation.introHeading && <h2 className={heading}>{translation.introHeading}</h2>}
        <p className="text-lg leading-relaxed text-neutral-100 [overflow-wrap:anywhere]"><InlineText text={translation.answer} /></p>
        {translation.introParagraphs?.map((paragraph, index) => <p key={index} className={body}><InlineText text={paragraph} /></p>)}
        <dl className="flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-sm text-neutral-200/90">
          <div><dt className="font-semibold">{t.author}</dt><dd>{translation.author.url ? <a className={link} href={translation.author.url}>{translation.author.name}</a> : translation.author.name}</dd></div>
          {translation.publishedAt && <div><dt className="font-semibold">{t.published}</dt><dd><time dateTime={translation.publishedAt}>{formatDate(translation.publishedAt, locale)}</time></dd></div>}
          {translation.reviewedAt && <div><dt className="font-semibold">{t.reviewed}</dt><dd><time dateTime={translation.reviewedAt}>{formatDate(translation.reviewedAt, locale)}</time></dd></div>}
        </dl>
      </header>
      {translation.sections.filter(section => section.blocks.length).map((section, index) => <section key={index} className="min-w-0 space-y-4">
        <h2 className={heading}>{section.heading}</h2>
        {section.blocks.map((block, i) => <ContentBlock key={i} block={block} />)}
      </section>)}
      {!!translation.sources?.length && <section className={`${panel} space-y-3`}><h2 className={heading}>{t.sources}</h2><ul className="space-y-3">{translation.sources.map((source, i) => <li key={i}><a className={link} href={source.url}>{source.title}</a>{source.note && <p className={body}>{source.note}</p>}</li>)}</ul></section>}
      {!!translation.serviceLinks?.length && <section className={`${panel} space-y-3`}><h2 className={heading}>{t.services}</h2><ul className="space-y-2">{translation.serviceLinks.map((item, i) => <li key={i}><a className={link} href={`/${locale}/${item.service}`}>{item.label}</a></li>)}</ul></section>}
      {!!related.length && <section className={`${panel} space-y-3`}><h2 className={heading}>{t.related}</h2><ul className="space-y-2">{related.map(entry => <li key={entry.article.slug}><a className={link} href={knowledgePath(locale, entry.article.slug)}>{entry.translation.title}</a></li>)}</ul></section>}
    </article>
  </KnowledgeShell>;
}
