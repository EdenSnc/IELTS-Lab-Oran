import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import SiteFooter from '@/components/SiteFooter';
import { Link } from '@/i18n/routing';
import { FACTS_REVIEWED_AT, VERIFIED_FACTS, type FactCategory } from '@/lib/facts';
import {
  CANONICAL_ORIGIN,
  SITE_NAME,
  SITE_URL,
  STANDALONE_PAGE_SEO_DESCRIPTIONS,
  STANDALONE_PAGE_SEO_TITLES,
  buildWebsitePageMetadata,
  defaultOgImageUrl,
  localizedUrl,
  toAlgeriaIsoDate,
  type Locale,
} from '@/lib/seo';

const COPY: Record<
  Locale,
  {
    breadcrumb: string;
    eyebrow: string;
    h1: string;
    intro: string;
    reviewed: string;
    jsonLink: string;
    llmsLink: string;
    sourceLabel: string;
    checkedLabel: string;
    categories: Record<FactCategory, string>;
    ctaTitle: string;
    ctaBody: string;
    ctaApply: string;
    ctaMock: string;
  }
> = {
  en: {
    breadcrumb: 'Verified Facts',
    eyebrow: 'Sourced & Dated Reference · IELTS Lab Oran',
    h1: 'Verified Facts About IELTS Lab Oran & IELTS in Algeria (2026)',
    intro:
      'Every core fact about IELTS Lab Oran, our hosted Oran classroom location, free Academic mock test, and official 2026 British Council Algeria exam rules—each paired with its source and verification date.',
    reviewed: 'Last verified: 2 December 2026 by Amine Senouci (IELTS Lab Oran)',
    jsonLink: 'Machine-readable JSON (/facts.json)',
    llmsLink: 'Full AI reference (/llms-full.txt)',
    sourceLabel: 'Source',
    checkedLabel: 'Checked',
    categories: {
      identity: 'Entity Identity, Founder & Independence',
      classes: 'In-Person Oran Classes & One-to-One Coaching',
      mock: 'Free Online IELTS Academic Mock Test',
      algeria_exam: 'Official 2026 IELTS Exam in Algeria',
      visas: 'Canada Express Entry & European Student Visas',
    },
    ctaTitle: 'Need personalised guidance for your target band?',
    ctaBody: 'Apply for small-group or one-to-one coaching in Oran (we reply on WhatsApp within 24 hours) or practise immediately on our free computer-delivered Academic mock.',
    ctaApply: 'Apply for IELTS classes',
    ctaMock: 'Open free Academic mock',
  },
  fr: {
    breadcrumb: 'Faits vérifiés',
    eyebrow: 'Référence sourcée et datée · IELTS Lab Oran',
    h1: 'Faits vérifiés sur IELTS Lab Oran et l’IELTS en Algérie (2026)',
    intro:
      'Chaque fait clé sur IELTS Lab Oran, notre lieu de cours temporaire à Oran, le test blanc Academic gratuit et les règles officielles 2026 du British Council Algérie — chacun accompagné de sa source et de sa date de vérification.',
    reviewed: 'Dernière vérification : 2 décembre 2026 par Amine Senouci (IELTS Lab Oran)',
    jsonLink: 'Fichier JSON structuré (/facts.json)',
    llmsLink: 'Référence IA complète (/llms-full.txt)',
    sourceLabel: 'Source',
    checkedLabel: 'Vérifié le',
    categories: {
      identity: 'Identité, fondateur et indépendance',
      classes: 'Cours en présentiel à Oran & coaching individuel',
      mock: 'Test blanc IELTS Academic gratuit en ligne',
      algeria_exam: 'Examen officiel IELTS en Algérie (2026)',
      visas: 'Entrée express Canada & visas d’études européens',
    },
    ctaTitle: 'Besoin d’un plan adapté à votre objectif de score ?',
    ctaBody: 'Postulez pour un petit groupe ou un suivi individuel à Oran (réponse sur WhatsApp sous 24 h) ou entraînez-vous dès maintenant sur le test blanc Academic gratuit.',
    ctaApply: 'Postuler aux cours IELTS',
    ctaMock: 'Ouvrir le test blanc gratuit',
  },
  ar: {
    breadcrumb: 'الحقائق الموثقة',
    eyebrow: 'مرجع موثق بالمصدر والتاريخ · IELTS Lab Oran',
    h1: 'حقائق موثقة عن IELTS Lab Oran واختبار IELTS في الجزائر (2026)',
    intro:
      'كل حقيقة أساسية حول IELTS Lab Oran، ومقر الدروس المؤقت في وهران، والاختبار التجريبي المجاني، وقواعد امتحان المجلس الثقافي البريطاني في الجزائر لسنة 2026 — كل منها مرفق بمصدره وتاريخ التحقق منه.',
    reviewed: 'آخر تحقق: 2 ديسمبر 2026 بواسطة أمين سنوسي (IELTS Lab Oran)',
    jsonLink: 'ملف JSON منظم (/facts.json)',
    llmsLink: 'المرجع الكامل للذكاء الاصطناعي (/llms-full.txt)',
    sourceLabel: 'المصدر',
    checkedLabel: 'تاريخ التحقق',
    categories: {
      identity: 'الهوية الرسمية، المؤسس والاستقلالية',
      classes: 'الدروس الحضورية في وهران والتدريب الفردي',
      mock: 'اختبار IELTS Academic التجريبي المجاني',
      algeria_exam: 'امتحان IELTS الرسمي في الجزائر (2026)',
      visas: 'الهجرة إلى كندا Express Entry وتأشيرات الدراسة الأوروبية',
    },
    ctaTitle: 'تحتاج توجيهاً مخصصاً للدرجة التي تستهدفها؟',
    ctaBody: 'قدّم لدورات المجموعات المصغرة أو التدريب الفردي في وهران (نرد عليك عبر واتساب خلال 24 ساعة) أو ابدأ التدريب فوراً على الاختبار التجريبي المجاني.',
    ctaApply: 'قدّم لدروس IELTS',
    ctaMock: 'افتح الاختبار التجريبي المجاني',
  },
};

const CATEGORY_ORDER: readonly FactCategory[] = ['identity', 'classes', 'mock', 'algeria_exam', 'visas'];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale: Locale = locale === 'fr' || locale === 'ar' ? locale : 'en';
  return buildWebsitePageMetadata({
    locale: safeLocale,
    path: 'facts',
    title: STANDALONE_PAGE_SEO_TITLES.facts[safeLocale],
    description: STANDALONE_PAGE_SEO_DESCRIPTIONS.facts[safeLocale],
  });
}

export default async function FactsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const safeLocale: Locale = locale === 'fr' || locale === 'ar' ? locale : 'en';
  const c = COPY[safeLocale];
  const isRtl = safeLocale === 'ar';
  const pageUrl = localizedUrl(safeLocale, 'facts');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: c.h1,
        description: STANDALONE_PAGE_SEO_DESCRIPTIONS.facts[safeLocale],
        inLanguage: safeLocale,
        dateModified: toAlgeriaIsoDate(FACTS_REVIEWED_AT),
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        primaryImageOfPage: defaultOgImageUrl(),
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['main h1', 'main header p', 'main dd'],
        },
      },
      {
        '@type': 'Dataset',
        '@id': `${CANONICAL_ORIGIN}/facts.json#dataset`,
        name: c.h1,
        description: c.intro,
        url: pageUrl,
        inLanguage: ['en', 'fr', 'ar'],
        dateModified: toAlgeriaIsoDate(FACTS_REVIEWED_AT),
        creator: { '@id': `${SITE_URL}/#organization` },
        distribution: {
          '@type': 'DataDownload',
          encodingFormat: 'application/json',
          contentUrl: `${CANONICAL_ORIGIN}/facts.json`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: SITE_NAME, item: localizedUrl(safeLocale) },
          { '@type': 'ListItem', position: 2, name: c.breadcrumb, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <main
        id="main-content"
        className={`mx-auto max-w-4xl px-6 pb-24 pt-32 ${isRtl ? 'font-cairo' : ''}`}
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">
          <Link href="/" className="hover:text-crimson underline-offset-4 hover:underline">
            {SITE_NAME}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-charcoal">{c.breadcrumb}</span>
        </nav>

        <header className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-crimson">{c.eyebrow}</p>
          <h1 className="site-display mt-2 text-4xl sm:text-5xl text-charcoal">{c.h1}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{c.intro}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-muted">
            <span>{c.reviewed}</span>
            <a href="/facts.json" className="text-crimson underline underline-offset-4 hover:text-crimson-hover">
              {c.jsonLink}
            </a>
            <a href="/llms-full.txt" className="text-crimson underline underline-offset-4 hover:text-crimson-hover">
              {c.llmsLink}
            </a>
          </div>
        </header>

        <div className="space-y-10">
          {CATEGORY_ORDER.map((cat) => {
            const items = VERIFIED_FACTS.filter((fact) => fact.category === cat);
            return (
              <section key={cat} className="rounded-2xl border border-rule bg-paper p-6 sm:p-8">
                <h2 className="site-display text-2xl text-charcoal">{c.categories[cat]}</h2>
                <dl className="mt-5 divide-y divide-rule">
                  {items.map((fact) => (
                    <div key={fact.id} className="py-4 first:pt-0 last:pb-0">
                      <dd className="text-sm sm:text-base font-medium leading-relaxed text-charcoal">
                        {fact.claim[safeLocale]}
                      </dd>
                      <dt className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                        <span>
                          {c.sourceLabel}:{' '}
                          <a
                            href={fact.sourceUrl}
                            target={fact.sourceUrl.startsWith(CANONICAL_ORIGIN) ? undefined : '_blank'}
                            rel={fact.sourceUrl.startsWith(CANONICAL_ORIGIN) ? undefined : 'noopener noreferrer'}
                            className="font-semibold text-crimson underline underline-offset-4"
                          >
                            {fact.sourceLabel[safeLocale]}
                          </a>
                        </span>
                        <span>
                          {c.checkedLabel}: <time dateTime={fact.checkedAt}>{fact.checkedAt}</time>
                        </span>
                      </dt>
                    </div>
                  ))}
                </dl>
              </section>
            );
          })}
        </div>

        <section className="site-editorial-cta mt-12 p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="site-display text-2xl sm:text-3xl text-white">{c.ctaTitle}</h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#f3edef]">{c.ctaBody}</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/#intake" className="site-btn-primary">
              {c.ctaApply}
            </Link>
            <Link href="/mock-test" className="site-btn-light">
              {c.ctaMock}
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter locale={safeLocale} />
    </>
  );
}
