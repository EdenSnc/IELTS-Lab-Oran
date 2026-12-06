import { CAMBRIDGE_BOOK, CLASSES_HASH, FREE_RESOURCES_SLUG, FREE_RESOURCES_UPDATED, MOCK_ACCOUNT_PATH, freeResources } from '@/lib/free-ielts-resources';
import { BOOK_LIBRARY_PATH, PUBLIC_BOOK_URL } from '@/lib/library/paths';
import { bookLibraryAvailable } from '@/lib/library/catalog';
import { NextResponse } from 'next/server';
import { FACTS_REVIEWED_AT, VERIFIED_FACTS } from '@/lib/facts';
import {
  CANONICAL_ORIGIN,
  GUIDE_POOL,
  HOMEPAGE_SEO_DESCRIPTIONS,
  HOMEPAGE_SEO_TITLES,
  SITE_NAME,
  STANDALONE_PAGE_SEO_DESCRIPTIONS,
  STANDALONE_PAGE_SEO_TITLES,
  articleDescription,
  articleSeoTitle,
  isIndexableLocalizedPath,
  localizedUrl,
  type ArticleSlug,
  type Locale,
} from '@/lib/seo';

function parseLocale(value: string | null): Locale {
  return value === 'fr' || value === 'ar' ? value : 'en';
}

function buildMarkdown(locale: Locale, subPath: string): string {
  const canonical = localizedUrl(locale, subPath);
  const header = [
    `---`,
    `site: ${SITE_NAME}`,
    `url: ${canonical}`,
    `locale: ${locale}`,
    `reviewed: ${subPath === 'articles/' + FREE_RESOURCES_SLUG ? FREE_RESOURCES_UPDATED : FACTS_REVIEWED_AT}`,
    `facts_json: ${CANONICAL_ORIGIN}/facts.json`,
    `llms_full: ${CANONICAL_ORIGIN}/llms-full.txt`,
    `---`,
    ``,
  ];

  if (subPath === '') {
    return [
      ...header,
      `# ${HOMEPAGE_SEO_TITLES[locale]}`,
      ``,
      `> ${HOMEPAGE_SEO_DESCRIPTIONS[locale]}`,
      ``,
      `## Core Verified Facts`,
      ...VERIFIED_FACTS.filter((f) => ['identity', 'classes', 'mock'].includes(f.category)).map(
        (f) => `- ${f.claim[locale]} *(Source: ${f.sourceUrl}, checked ${f.checkedAt})*`,
      ),
      ``,
      `## Verified IELTS Algeria Guides`,
      ...GUIDE_POOL.map((g) => `- [${g.title[locale]}](${localizedUrl(locale, `articles/${g.slug}`)})`),
      ``,
      `## Key Links`,
      `- [Verified Facts Page](${localizedUrl(locale, 'facts')})`,
      `- [Free IELTS Academic Mock Test](${localizedUrl(locale, 'mock-test')})`,
      `- [About & Instructor](${localizedUrl(locale, 'about')})`,
      `- [All Guides](${localizedUrl(locale, 'articles')})`,
    ].join('\n');
  }

  if (subPath === 'facts') {
    return [
      ...header,
      `# ${STANDALONE_PAGE_SEO_TITLES.facts[locale]}`,
      ``,
      `> ${STANDALONE_PAGE_SEO_DESCRIPTIONS.facts[locale]}`,
      ``,
      ...VERIFIED_FACTS.map(
        (f, i) => `${i + 1}. **${f.id}** (${f.category}): ${f.claim[locale]} — Source: ${f.sourceUrl} (checked ${f.checkedAt})`,
      ),
    ].join('\n');
  }

  if (subPath === 'about' || subPath === 'mock-test' || subPath === 'privacy' || subPath === 'terms') {
    const relatedFacts = VERIFIED_FACTS.filter((f) =>
      subPath === 'mock-test' ? f.category === 'mock' || f.category === 'identity' : f.category === 'identity' || f.category === 'classes',
    );
    return [
      ...header,
      `# ${STANDALONE_PAGE_SEO_TITLES[subPath][locale]}`,
      ``,
      `> ${STANDALONE_PAGE_SEO_DESCRIPTIONS[subPath][locale]}`,
      ``,
      `## Verified Facts`,
      ...relatedFacts.map((f) => `- ${f.claim[locale]} *(checked ${f.checkedAt})*`),
      ``,
      `Full human HTML page: ${canonical}`,
    ].join('\n');
  }

  if (subPath === 'articles') {
    return [
      ...header,
      `# IELTS Algeria Guides | ${SITE_NAME}`,
      ``,
      ...GUIDE_POOL.map((g) => `- [${g.title[locale]}](${localizedUrl(locale, `articles/${g.slug}`)})`),
    ].join('\n');
  }

  if (subPath === `articles/${FREE_RESOURCES_SLUG}`) {
    const t = freeResources[locale];
    return [
      ...header,
      '#' + ' ' + t.heading,
      '',
      t.intro,
      '',
      '## ' + CAMBRIDGE_BOOK,
      t.exercise + ' · ' + t.pages + ' · ' + t.format,
      ...(bookLibraryAvailable() ? ['[' + t.download + '](' + CANONICAL_ORIGIN + PUBLIC_BOOK_URL + ')'] : []),
      t.audio,
      ...(bookLibraryAvailable() ? ['', '## ' + t.libraryTitle, t.libraryText, '[' + t.libraryLink + '](' + localizedUrl(locale, BOOK_LIBRARY_PATH.slice(1)) + ')'] : []),
      '',
      '## ' + t.methodTitle,
      t.method,
      '',
      '## ' + t.mockTitle,
      t.mockText,
      '[' + t.mockLink + '](' + localizedUrl(locale, MOCK_ACCOUNT_PATH.slice(1)) + ')',
      '',
      '## ' + t.classesTitle,
      t.classesText,
      '[' + t.classesLink + '](' + localizedUrl(locale) + CLASSES_HASH + ')',
    ].join('\n');
  }

  if (subPath.startsWith('articles/')) {
    const slug = subPath.slice('articles/'.length);
    const guide = GUIDE_POOL.find((g) => g.slug === slug);
    const title = guide ? guide.title[locale] : subPath;
    const desc =
      slug === 'first-ielts-preparation-cohort-oran'
        ? VERIFIED_FACTS.find((f) => f.id === 'cohort-price')?.claim[locale] ?? ''
        : slug === 'ielts-one-skill-retake-algeria'
          ? VERIFIED_FACTS.find((f) => f.id === 'algeria-osr-fee')?.claim[locale] ?? ''
          : articleDescription(locale, slug as ArticleSlug);
    const seoTitle =
      slug === 'first-ielts-preparation-cohort-oran' || slug === 'ielts-one-skill-retake-algeria'
        ? title
        : articleSeoTitle(locale, slug as ArticleSlug);
    const relevantFacts = VERIFIED_FACTS.filter((f) => {
      if (slug.includes('canada') || slug.includes('italy') || slug.includes('tlscontact')) return f.category === 'visas' || f.category === 'algeria_exam';
      if (slug.includes('cohort')) return f.category === 'classes' || f.category === 'identity';
      return f.category === 'algeria_exam' || f.category === 'mock';
    });
    return [
      ...header,
      `# ${seoTitle}`,
      ``,
      `> ${desc}`,
      ``,
      `## Verified Supporting Facts`,
      ...relevantFacts.map((f) => `- ${f.claim[locale]} *(Source: ${f.sourceUrl}, checked ${f.checkedAt})*`),
      ``,
      `Full interactive HTML guide: ${canonical}`,
    ].join('\n');
  }

  return [...header, `# ${SITE_NAME}`, ``, `Canonical URL: ${canonical}`].join('\n');
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const locale = parseLocale(url.searchParams.get('locale'));
  const subPath = (url.searchParams.get('path') ?? '').replace(/^\/+|\/+$/gu, '');
  const isRewrittenCanonical = url.searchParams.get('rewritten') === '1';
  if (!isIndexableLocalizedPath(subPath)) {
    return new NextResponse('# Not Found\n', {
      status: 404,
      headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'X-Robots-Tag': 'noindex, nofollow' },
    });
  }

  const body = buildMarkdown(locale, subPath);
  const headers: Record<string, string> = {
    'Content-Type': 'text/markdown; charset=utf-8',
    'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    'Vary': 'Accept, User-Agent',
    'Link': `<${localizedUrl(locale, subPath)}>; rel="canonical"`,
  };
  if (!isRewrittenCanonical) {
    headers['X-Robots-Tag'] = 'noindex';
  }
  return new NextResponse(body, {
    status: 200,
    headers,
  });
}
