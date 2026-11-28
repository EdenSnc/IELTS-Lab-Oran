import { notFound, redirect } from 'next/navigation';
import MockTestClientBoundary from '@/components/mock-test/MockTestClientBoundary';
import { FULL_MOCK_SIMULATOR_ALIAS, loadDeliveryTest } from '@/lib/content/load-delivery-test';
import { landingLocale } from '@/lib/landing-copy';

export default async function MockTestEnginePage({
  params,
  searchParams,
}: {
  params: Promise<{ testId: string }>;
  searchParams: Promise<{ locale?: string | string[] }>;
}) {
  const { testId } = await params;
  if (testId === FULL_MOCK_SIMULATOR_ALIAS) {
    const { locale } = await searchParams;
    redirect(`/${landingLocale(typeof locale === 'string' ? locale : 'en')}/mock-test/start`);
  }
  const test = await loadDeliveryTest(testId);
  if (!test) notFound();

  return <MockTestClientBoundary test={test} />;
}
