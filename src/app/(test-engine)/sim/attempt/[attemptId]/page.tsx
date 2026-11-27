import { landingLocale } from '@/lib/landing-copy';
import CommercialAttemptClient from '@/components/mock-test/CommercialAttemptClient';

export default async function CommercialAttemptPage({
  params,
  searchParams,
}: {
  params: Promise<{ attemptId: string }>;
  searchParams: Promise<{ locale?: string }>;
}) {
  const { attemptId } = await params;
  return <CommercialAttemptClient attemptId={attemptId} locale={landingLocale((await searchParams).locale ?? '')} />;
}
