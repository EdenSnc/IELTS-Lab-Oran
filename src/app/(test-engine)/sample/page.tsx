import type { Metadata } from 'next';
import MockTestClientBoundary from '@/components/mock-test/MockTestClientBoundary';
import { createOriginalReadingSample } from '@/lib/content/original-reading-sample';
import { landingLocale } from '@/lib/landing-copy';
import { CANONICAL_ORIGIN } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_ORIGIN),
  title: 'Free IELTS Reading Computer Sample | IELTS Lab Oran',
  description: 'Try five original IELTS-style Reading questions in the IELTSLab practice interface.',
  robots: { index: false, follow: false },
  alternates: { canonical: null, languages: {} },
  openGraph: null,
  twitter: null,
};

export default async function FreeSamplePage({ searchParams }: { searchParams: Promise<{ locale?: string }> }) {
  const locale = landingLocale((await searchParams).locale ?? '');
  return <MockTestClientBoundary test={createOriginalReadingSample()} sampleMode locale={locale} />;
}
