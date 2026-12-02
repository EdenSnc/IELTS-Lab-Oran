import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import ArticleTrust, { ArticleBreadcrumb } from '@/components/ArticleTrust';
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
    modifiedTime: '2026-12-02',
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
    provider: { '@type': 'EducationalOrganization', '@id': 'https://www.ieltslab.org/#organization', name: 'IELTS Lab Oran', url: localizedUrl(locale) },
    inLanguage: locale,
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'onsite',
      courseWorkload: 'P1M',
      location: {
        '@type': 'Place',
        name: VENUE_NAME,
        address: { '@type': 'PostalAddress', streetAddress: 'Millennium, Bir El Djir', addressLocality: 'Oran', addressRegion: 'Oran', addressCountry: 'DZ' },
        geo: { '@type': 'GeoCoordinates', latitude: 35.7273842, longitude: -0.56386 },
        hasMap: VENUE_MAP_URL,
      },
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
      <main id="main-content" className={`mx-auto w-full max-w-3xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36 ${locale === 'ar' ? 'font-cairo' : ''}`} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
        <article>
          <ArticleBreadcrumb locale={locale} title={t.articleTitle} />
          <p className="mb-3 text-sm font-semibold text-crimson">{isFull ? t.closedTitle : t.openLabel}</p>
          <h1 className="site-display text-4xl text-charcoal sm:text-5xl">{t.articleTitle}</h1>
          <p className="mt-4 text-2xl font-bold text-charcoal"><bdi>{t.price}</bdi></p>
          <a href={VENUE_MAP_URL} target="_blank" rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-11 flex-wrap items-center gap-x-2 font-semibold text-muted underline-offset-4 hover:underline">
            <bdi>{VENUE_NAME}</bdi><span aria-hidden="true">·</span>{landing[locale].place}
          </a>
          <p className="mt-4 max-w-prose text-base leading-7 text-muted">{isFull ? t.closedDesc : t.next}</p>
          <Link href="/#intake" className="site-btn-primary mt-6">
            {isFull ? t.closedCta : t.apply}
          </Link>
          <div className="mt-9 border-t border-rule pt-5">
            <Link href="/mock-test/start" rel="nofollow" prefetch={false} className="inline-flex min-h-11 items-center gap-2 font-bold text-crimson underline underline-offset-4">
              {t.freeMock}
            </Link>
            <p className="text-sm text-muted">{t.mockAccount}</p>
          </div>
          <div className="mt-12">
            <ArticleTrust
              locale={locale}
              slug={slug}
              title={t.articleTitle}
              description={t.desc}
              publishedAt="2026-11-16"
              reviewedAt="2026-12-02"
              sources={[
                {
                  label: locale === 'fr'
                    ? 'CCE School (Millennium, Oran) sur Google Maps'
                    : locale === 'ar'
                      ? 'موقع CCE School (ميلينيوم، وهران) على خرائط Google'
                      : 'CCE School (Millennium, Oran) on Google Maps',
                  href: VENUE_MAP_URL,
                },
                {
                  label: locale === 'fr'
                    ? 'British Council Algérie : réservation officielle de l’examen IELTS'
                    : locale === 'ar'
                      ? 'المجلس الثقافي البريطاني الجزائر: الحجز الرسمي لاختبار IELTS'
                      : 'British Council Algeria: official IELTS exam booking',
                  href: locale === 'fr'
                    ? 'https://www.britishcouncil.dz/fr/examen/ielts/reserver-examen'
                    : 'https://www.britishcouncil.dz/en/exam/ielts/book-test',
                },
              ]}
            />
          </div>
        </article>
      </main>
    </>
  );
}
