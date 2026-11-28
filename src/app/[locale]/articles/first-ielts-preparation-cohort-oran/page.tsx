import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import { Link } from '@/i18n/routing';
import { getFoundingCohortStatus } from '@/lib/cohort';
import { COHORT_ARTICLE_PATH, cohortLaunch } from '@/lib/cohort-launch';
import { landing, landingLocale } from '@/lib/landing-copy';
import { VENUE_MAP_URL, VENUE_NAME } from '@/lib/location';
import { COURSE_PRICE_DZD, buildArticleMetadata, localizedUrl } from '@/lib/seo';

const slug = COHORT_ARTICLE_PATH.slice('/articles/'.length);

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = landingLocale((await params).locale);
  const t = cohortLaunch[locale];
  return buildArticleMetadata({
    locale,
    slug,
    title: t.title,
    description: t.desc,
    publishedTime: '2026-11-16',
    modifiedTime: '2026-11-28',
  });
}

export default async function FirstCohortArticle() {
  const locale = landingLocale(await getLocale());
  const t = cohortLaunch[locale];
  const { isFull } = getFoundingCohortStatus();
  const url = localizedUrl(locale, `articles/${slug}`);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    '@id': `${url}#course`,
    name: t.title,
    description: t.desc,
    provider: { '@type': 'EducationalOrganization', name: 'IELTS Lab Oran', url: localizedUrl(locale) },
    inLanguage: locale,
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'onsite',
      location: { '@type': 'Place', name: VENUE_NAME, hasMap: VENUE_MAP_URL },
    },
    offers: {
      '@type': 'Offer',
      url,
      price: COURSE_PRICE_DZD,
      priceCurrency: 'DZD',
      availability: isFull ? 'https://schema.org/SoldOut' : 'https://schema.org/LimitedAvailability',
    },
  };

  return (
    <>
      <Navbar landing />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <main id="main-content" className="mx-auto w-full max-w-2xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        <article>
          <p className="mb-3 text-sm font-semibold text-crimson">{isFull ? t.closedTitle : t.openLabel}</p>
          <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight text-charcoal sm:text-5xl">{t.articleTitle}</h1>
          <p className="mt-4 text-2xl font-bold text-charcoal"><bdi>{t.price}</bdi></p>
          <a href={VENUE_MAP_URL} target="_blank" rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-11 flex-wrap items-center gap-x-2 font-semibold text-gray-700 underline-offset-4 hover:underline">
            <bdi>{VENUE_NAME}</bdi><span aria-hidden="true">·</span>{landing[locale].place}
          </a>
          <p className="mt-4 max-w-prose text-base leading-7 text-gray-700">{isFull ? t.closedDesc : t.next}</p>
          <Link href="/#intake" className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-crimson px-5 text-sm font-bold text-white transition-colors hover:bg-red-800">
            {isFull ? t.closedCta : t.apply}
          </Link>
          <div className="mt-9 border-t border-gray-200 pt-5">
            <Link href="/mock-test/start" rel="nofollow" prefetch={false} className="inline-flex min-h-11 items-center gap-2 font-bold text-crimson underline underline-offset-4">
              {t.freeMock}
            </Link>
            <p className="text-sm text-gray-700">{t.mockAccount}</p>
          </div>
        </article>
      </main>
    </>
  );
}
