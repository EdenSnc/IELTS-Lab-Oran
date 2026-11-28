import { redirect } from 'next/navigation';
import { landingLocale } from '@/lib/landing-copy';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const locale = landingLocale((await params).locale);
  const path = `/${locale}/mock-test`;
  const { data: { user } } = await (await createSupabaseServerClient()).auth.getUser();
  if (user) redirect(path);
  redirect(`/${locale}/auth/sign-up?next=${encodeURIComponent(path)}`);
}
