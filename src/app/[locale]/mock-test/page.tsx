import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import Navbar from '@/components/Navbar';
import SiteFooter from '@/components/SiteFooter';
import StartAcademicPreview from '@/components/StartAcademicPreview';
import { landing, landingLocale } from '@/lib/landing-copy';
import { getAcademicPreviewBlueprint } from '@/lib/attempts/academic-preview';
import { buildLocaleRootMetadata, localizedUrl } from '@/lib/seo';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import '../home.css';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = landingLocale((await params).locale);
  const t = landing[locale];
  const { metadataBase } = buildLocaleRootMetadata(locale);
  const canonical = localizedUrl(locale, 'mock-test');
  return {
    metadataBase,
    title: t.mockTitle,
    description: t.mockLead,
    alternates: { canonical, languages: { en: localizedUrl('en', 'mock-test'), fr: localizedUrl('fr', 'mock-test'), ar: localizedUrl('ar', 'mock-test'), 'x-default': localizedUrl('en', 'mock-test') } },
    openGraph: { title: t.mockTitle, description: t.mockLead, url: canonical, type: 'website' },
  };
}

export default async function MockPreview({ params }: Props) {
  const locale = landingLocale((await params).locale);
  const t = landing[locale];
  const { data: { user } } = await (await createSupabaseServerClient()).auth.getUser();
  if (!user) redirect(`/${locale}/auth/sign-up?next=${encodeURIComponent(`/${locale}/mock-test`)}`);

  const blueprint = process.env.ATTEMPTS_ENABLED === 'false'
    ? null
    : await getAcademicPreviewBlueprint().catch(() => null);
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
        {blueprint ? <StartAcademicPreview locale={locale} /> : <p role="status">{t.unavailable}</p>}
      </main>
      <SiteFooter locale={locale} hideReadingSample />
    </div>
  );
}
