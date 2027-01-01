const assert = require('node:assert/strict');
const { test } = require('node:test');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');

// Same isolated TypeScript loader pattern as the existing pricing tests.
const cache = new Map();
function load(filename) {
  if (cache.has(filename)) return cache.get(filename).exports;
  const m = new Module(filename, module);
  cache.set(filename, m);
  m.filename = filename;
  m.paths = module.paths;
  m.require = request => {
    if (!request.startsWith('.')) return Module.prototype.require.call(m, request);
    const base = path.resolve(path.dirname(filename), request);
    for (const ext of ['.ts', '.tsx']) {
      if (require('node:fs').existsSync(base + ext)) return load(base + ext);
    }
    throw new Error(`Unknown local module ${request}`);
  };
  m._compile(ts.transpileModule(readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX } }).outputText, filename);
  return m.exports;
}
const base = path.join(__dirname, '..', 'app', 'pl', 'wiedza');
const content = load(path.join(base, 'knowledge-content.ts'));
const seo = load(path.join(base, 'knowledge-seo.tsx'));
const copy = load(path.join(base, 'knowledge-copy.ts')).copy;

test('Index metadata and sitemap reflect only the published registry', () => {
  const sitemap = seo.knowledgeSitemapEntries().map(entry => entry.url);
  const expected = [];
  for (const locale of content.locales) {
    const entries = content.publishedArticles(locale);
    const landing = `https://www.serpakowski.pl/${locale}/wiedza`;
    if (entries.length) expected.push(landing, ...entries.map(entry => `${landing}/${entry.article.slug}`));
    assert.equal(content.findPublishedArticle(locale, '__nonexistent__'), undefined);
    const meta = seo.knowledgeMetadata(locale);
    assert.equal(meta.robots.index, entries.length > 0);
    assert.equal(meta.robots.follow, true);
    assert.equal(meta.alternates.canonical, `https://www.serpakowski.pl/${locale}/wiedza`);
    assert.ok(meta.title.startsWith(copy[locale].title));
    assert.deepEqual(Object.keys(copy[locale].categories).sort(), [...content.categories].sort());
  }
  assert.deepEqual(sitemap, expected);
});

test('Publication is explicit, locale-specific, and requires complete Polish primary metadata', () => {
  // In-memory test fixture only: never added to the article registry or routes.
  const entry = { title: 'Test', description: 'Test', answer: 'Test', sections: [{ heading: 'Test', blocks: [{ kind: 'paragraph', text: 'Test' }] }], status: 'published', author: { name: 'Test', type: 'Person' }, publishedAt: '2026-01-01' };
  const article = { slug: 'test-fixture', category: 'screening', translations: { pl: entry, ru: { status: 'draft' }, en: entry } };
  assert.deepEqual(content.articleLanguages(article), ['pl', 'en']);
  const meta = seo.articleMetadata('en', article, entry);
  assert.deepEqual(meta.alternates.languages, {
    pl: 'https://www.serpakowski.pl/pl/wiedza/test-fixture',
    en: 'https://www.serpakowski.pl/en/wiedza/test-fixture',
    'x-default': 'https://www.serpakowski.pl/pl/wiedza/test-fixture',
  });
  assert.equal(meta.robots.index, true);
  assert.equal(content.publishedTranslation(article, 'ru'), undefined);
  assert.deepEqual(content.articleLanguages({ ...article, category: 'sales' }), []);
  assert.deepEqual(content.articleLanguages({ ...article, translations: { en: entry } }), []);
  assert.equal(content.publishedTranslation({ ...article, translations: { pl: entry, en: { ...entry, publishedAt: '2026-02-31' } } }, 'en'), undefined);
  assert.ok(content.publishedTranslation({ ...article, translations: { pl: entry, en: { ...entry, reviewedAt: '2025-01-01' } } }, 'en'));
  const unknownDate = { ...entry, publishedAt: undefined, reviewedAt: '2026-01-01' };
  assert.ok(content.publishedTranslation({ ...article, translations: { pl: unknownDate } }, 'pl'));
  const undatedMeta = seo.articleMetadata('pl', article, unknownDate);
  assert.equal(undatedMeta.openGraph.publishedTime, undefined);
  assert.equal(undatedMeta.openGraph.modifiedTime, undefined);
  const undatedGraph = JSON.parse(seo.ArticleStructuredData({locale:'pl',article,translation:unknownDate}).props.dangerouslySetInnerHTML.__html)['@graph'];
  assert.equal(undatedGraph[0].datePublished, undefined);
  assert.equal(undatedGraph[0].dateModified, undefined);
  const markup = seo.ArticleStructuredData({ locale: 'en', article, translation: entry });
  const graph = JSON.parse(markup.props.dangerouslySetInnerHTML.__html)['@graph'];
  assert.deepEqual(graph.map(item => item['@type']), ['Article', 'BreadcrumbList']);
  assert.equal(graph[0].author.name, entry.author.name);
  assert.equal(graph[0].datePublished, entry.publishedAt);
  assert.equal(graph[0].dateModified, undefined);
  // Exercise future inclusion using only the isolated test module's in-memory registry.
  const before = content.articles.length;
  content.articles.push(article);
  try {
    const urls = seo.knowledgeSitemapEntries().map(item => item.url);
    assert.ok(urls.includes('https://www.serpakowski.pl/pl/wiedza/test-fixture'));
    assert.ok(urls.includes('https://www.serpakowski.pl/en/wiedza/test-fixture'));
    assert.ok(!urls.includes('https://www.serpakowski.pl/ru/wiedza/test-fixture'));
  } finally { content.articles.splice(before, 1); }
});
