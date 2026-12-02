import Navbar from '@/components/Navbar';
import { Link } from '@/i18n/routing';
import { getLocale } from 'next-intl/server';
import { getArticlesListContent, ArticleLocale } from '@/lib/articleContent';
import type { ComponentProps } from 'react';
import ArticleMobileCta from '@/components/ArticleMobileCta';
import {
  Locale,
  SITE_NAME,
  SITE_URL,
  buildWebsitePageMetadata,
  defaultOgImageUrl,
  localizedUrl,
} from '@/lib/seo';

type ArticleHref = ComponentProps<typeof Link>['href'];

const GUIDE_BREADCRUMB: Record<Locale, string> = {
  en: 'IELTS Guides',
  fr: 'Guides IELTS',
  ar: 'أدلة IELTS',
};

const HUB_INTRO: Record<Locale, string> = {
  en: 'Every guide below is written and fact-checked in Algeria against primary official sources—covering the 40,000 DA registration fee, computer-delivered exam tools, One Skill Retake rules, European student visas, and Canada Express Entry CLB thresholds.',
  fr: 'Chaque guide ci-dessous est rédigé et vérifié en Algérie à partir des sources officielles : tarif de 40 000 DA, format 100 % sur ordinateur, règles One Skill Retake, visas d’études européens et seuils CLB pour Entrée express Canada.',
  ar: 'تم إعداد ومراجعة جميع الأدلة أدناه خصيصاً للمترشحين في الجزائر بالاعتماد المباشر على المصادر الرسمية المعتمدة: رسوم التسجيل البالغة 40,000 دج، نظام الامتحان المحوسب بالكامل، شروط إعادة مهارة واحدة (One Skill Retake)، متطلبات تأشيرات الدراسة في إيطاليا وبريطانيا وفرنسا، وجداول معادلة نقاط CLB لبرنامج الهجرة الكندي Express Entry.',
};

export async function generateMetadata({ params }: { params: Promise<{ locale: ArticleLocale }> }) {
  const { locale } = await params;
  const safeLocale: Locale = locale === 'fr' || locale === 'ar' ? locale : 'en';
  const c = getArticlesListContent(safeLocale);
  return buildWebsitePageMetadata({
    locale: safeLocale,
    path: 'articles',
    title: `${c.pageTitle} | ${SITE_NAME}`,
    description: c.pageSubtitle,
  });
}

export default async function ArticlesPage() {
  const rawLocale = await getLocale();
  const locale: Locale = rawLocale === 'fr' || rawLocale === 'ar' ? rawLocale : 'en';
  const c = getArticlesListContent(locale);
  const isRtl = locale === 'ar';
  const pageUrl = localizedUrl(locale, 'articles');

  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        '@id': organizationId,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/logo_rounded.png`,
          width: 512,
          height: 512,
        },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: ['en', 'fr', 'ar'],
        publisher: { '@id': organizationId },
      },
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#collection`,
        url: pageUrl,
        name: c.pageTitle,
        description: c.pageSubtitle,
        inLanguage: locale,
        primaryImageOfPage: defaultOgImageUrl(),
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': `${pageUrl}#itemlist` },
      },
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#itemlist`,
        numberOfItems: c.articles.length,
        itemListElement: c.articles.map((article, index) => {
          const itemUrl = localizedUrl(locale, article.href.replace(/^\//, ''));
          return {
            '@type': 'ListItem',
            position: index + 1,
            name: article.title,
            url: itemUrl,
            item: {
              '@type': 'Article',
              url: itemUrl,
              name: article.title,
            },
          };
        }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: SITE_NAME,
            item: localizedUrl(locale),
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: GUIDE_BREADCRUMB[locale],
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <main
        id="main-content"
        className={`site-wrap pb-24 pt-32 sm:pt-36 relative z-10 ${isRtl ? 'font-cairo' : ''}`}
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">
          <Link href="/" className="hover:text-crimson underline-offset-4 hover:underline">
            {SITE_NAME}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-charcoal">{GUIDE_BREADCRUMB[locale]}</span>
        </nav>

        <header className="max-w-3xl pb-12">
          <h1 className="site-display text-4xl sm:text-5xl md:text-6xl text-charcoal mb-5">{c.pageTitle}</h1>
          <p className="text-lg sm:text-xl text-muted leading-relaxed">{c.pageSubtitle}</p>
          <p className="mt-4 text-sm text-muted leading-relaxed">{HUB_INTRO[locale]}</p>
        </header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {c.articles.map((article) => (
            <Link
              key={article.href}
              href={article.href as ArticleHref}
              className="group flex flex-col justify-between rounded-2xl border border-rule bg-paper p-6 transition-all hover:border-crimson/40 hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-crimson">{article.category}</div>
                <h2 className="mb-2.5 text-lg font-bold leading-snug text-charcoal transition-colors group-hover:text-crimson">{article.title}</h2>
                <p className="text-sm leading-relaxed text-muted line-clamp-3">{article.desc}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-charcoal group-hover:text-crimson">
                {locale === 'fr' ? 'Lire le guide →' : locale === 'ar' ? 'اقرأ الدليل ←' : 'Read guide →'}
              </span>
            </Link>
          ))}
        </div>
      </main>

      <ArticleMobileCta />
    </>
  );
}
