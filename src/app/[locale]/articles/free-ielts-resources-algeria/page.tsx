import { getLocale } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import { ArticleBreadcrumb } from '@/components/ArticleTrust';
import { Link } from '@/i18n/routing';
import {
  CAMBRIDGE_BOOK,
  CAMBRIDGE_REFERENCE,
  CLASSES_HASH,
  FREE_RESOURCES_SLUG,
  FREE_RESOURCES_UPDATED,
  MOCK_ACCOUNT_PATH,
  freeResources,
} from '@/lib/free-ielts-resources';
import { buildArticleMetadata, localizedUrl, SITE_NAME, SITE_URL, type Locale } from '@/lib/seo';

import { bookLibraryAvailable } from '@/lib/library/catalog';
import { BOOK_LIBRARY_PATH, PUBLIC_BOOK_URL } from '@/lib/library/paths';

const published = '2026-07-29';
const inlineLink = 'inline-flex min-h-11 items-center font-semibold text-crimson underline underline-offset-4';

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const { title, description } = freeResources[locale];
  return buildArticleMetadata({
    locale,
    slug: FREE_RESOURCES_SLUG,
    title,
    description,
    publishedTime: published,
    modifiedTime: FREE_RESOURCES_UPDATED,
  });
}

export default async function FreeIeltsResourcesPage() {
  const locale = await getLocale() as Locale;
  const t = freeResources[locale];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: t.heading,
    description: t.description,
    mainEntityOfPage: localizedUrl(locale, 'articles/' + FREE_RESOURCES_SLUG),
    inLanguage: locale,
    datePublished: published,
    dateModified: FREE_RESOURCES_UPDATED,
    author: { '@type': 'Organization', '@id': SITE_URL + '/#organization', name: SITE_NAME, url: SITE_URL },
    publisher: { '@id': SITE_URL + '/#organization' },
    citation: CAMBRIDGE_REFERENCE,
  };

  return (
    <>
      <Navbar />
      <main id="main-content" className="wrap mx-auto w-full max-w-3xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        <article>
          <ArticleBreadcrumb locale={locale} title={t.heading} />
          <header data-enter>
            <h1 className="site-display text-balance text-4xl leading-[1.1] text-charcoal sm:text-5xl">{t.heading}</h1>
            <p className="mt-4 max-w-[64ch] leading-relaxed text-muted sm:text-lg">{t.intro}</p>
          </header>

          <section className="mt-7 rounded-2xl border border-rule bg-paper p-5 sm:p-6">
            <h2 className="text-xl font-extrabold text-charcoal"><bdi>{CAMBRIDGE_BOOK}</bdi></h2>
            <p className="mt-2 text-sm text-muted">{t.exercise}</p>
            <ul role="list" className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-charcoal">
              <li><bdi>{t.pages}</bdi></li>
              <li><mark className="rounded-sm bg-[#fde047] px-1 text-inherit"><bdi>{t.format}</bdi></mark></li>
            </ul>
            {bookLibraryAvailable() && (
              <a href={PUBLIC_BOOK_URL} download className="site-btn-primary mt-4 inline-flex min-h-11 items-center justify-center">
                {t.download}
              </a>
            )}
            <p className="mt-2 text-sm leading-relaxed text-muted">{t.audio}</p>
          </section>

          {bookLibraryAvailable() && (
            <section className="mt-8 border-t border-rule pt-7">
              <h2 className="text-2xl font-extrabold text-charcoal">{t.libraryTitle}</h2>
              <p className="mt-2 max-w-[64ch] leading-relaxed text-muted">{t.libraryText}</p>
              <Link href={BOOK_LIBRARY_PATH} prefetch={false} className={inlineLink + ' mt-2'}>{t.libraryLink}</Link>
            </section>
          )}

          <section className="mt-8">
            <h2 className="text-xl font-extrabold text-charcoal">{t.methodTitle}</h2>
            <p className="mt-2 max-w-[64ch] leading-relaxed text-muted">{t.method}</p>
          </section>

          <section className="mt-8 border-t border-rule pt-7">
            <h2 className="text-2xl font-extrabold text-charcoal">{t.mockTitle}</h2>
            <p className="mt-2 max-w-[64ch] leading-relaxed text-muted">{t.mockText}</p>
            <Link href={MOCK_ACCOUNT_PATH} prefetch={false} className={inlineLink + ' mt-2'}>
              {t.mockLink}
            </Link>
          </section>

          <section className="mt-8 border-t border-rule pt-7">
            <h2 className="text-xl font-extrabold text-charcoal">{t.classesTitle}</h2>
            <p className="mt-2 max-w-[64ch] leading-relaxed text-muted">{t.classesText}</p>
            <Link href={'/' + CLASSES_HASH} className={inlineLink}>{t.classesLink}</Link>
          </section>

          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        </article>
      </main>
    </>
  );
}
