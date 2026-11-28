import type { Metadata } from 'next';
import { Link } from '@/i18n/routing';
import Navbar from '@/components/Navbar';
import SiteFooter from '@/components/SiteFooter';
import StartAcademicPreview from '@/components/StartAcademicPreview';
import { landing, landingLocale } from '@/lib/landing-copy';
import { getAcademicPreviewBlueprint } from '@/lib/attempts/academic-preview';
import { buildWebsitePageMetadata, localizedUrl, STANDALONE_PAGE_SEO_DESCRIPTIONS, STANDALONE_PAGE_SEO_TITLES } from '@/lib/seo';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import '../home.css';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = landingLocale((await params).locale);
  return buildWebsitePageMetadata({
    locale,
    path: 'mock-test',
    title: STANDALONE_PAGE_SEO_TITLES['mock-test'][locale],
    description: STANDALONE_PAGE_SEO_DESCRIPTIONS['mock-test'][locale],
  });
}

export default async function MockPreview({ params }: Props) {
  const locale = landingLocale((await params).locale);
  const t = landing[locale];
  const { data: { user } } = await (await createSupabaseServerClient()).auth.getUser();
  const canStart = user && process.env.ATTEMPTS_ENABLED !== 'false'
    && await getAcademicPreviewBlueprint().catch(() => null);
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'IELTS Lab Oran', item: localizedUrl(locale) },
      { '@type': 'ListItem', position: 2, name: t.mockTitle, item: localizedUrl(locale, 'mock-test') },
    ],
  };

  return (
    <div className="home-page">
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c') }} />
      <main id="main-content" className="home-mock-page">
        <h1>{t.mockTitle}</h1>
        <p className="home-lead">{t.mockLead}</p>
        <p>{t.mockDetail}</p>
        {user ? (
          canStart ? <StartAcademicPreview locale={locale} /> : <p role="status">{t.unavailable}</p>
        ) : (
          <div className="home-hero-actions">
            <Link href="/mock-test/start" rel="nofollow" prefetch={false} className="home-button">{t.signup}</Link>
            <Link href={{ pathname: '/auth/sign-in', query: { next: `/${locale}/mock-test` } }} rel="nofollow" prefetch={false} className="home-link">{t.signin}</Link>
          </div>
        )}
      </main>
      <SiteFooter locale={locale} hideReadingSample />
    </div>
  );
}
