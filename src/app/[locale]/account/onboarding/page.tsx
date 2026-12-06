import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import OnboardingForm from '@/components/auth/OnboardingForm';
import { authCopyForLocale } from '@/components/auth/auth-copy';
import TestBrand from '@/components/brand/TestBrand';
import { assertAccountReady } from '@/lib/auth/account-readiness';
import { syncApplicationUser } from '@/lib/auth/request-user';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { CANONICAL_ORIGIN } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_ORIGIN),
  robots: { index: false, follow: false },
};

export default async function AccountOnboardingPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ preview?: string; library?: string }> }) {
  const { locale } = await params;
  const target = await searchParams;
  const destination = target.library === '1' ? '/' + locale + '/learn/library' : target.preview === '1' ? `/${locale}/mock-test` : `/${locale}/account`;
  const client = await createSupabaseServerClient();
  const { data } = await client.auth.getUser();
  if (!data.user) redirect(`/${locale}/auth/sign-in`);
  const user = await syncApplicationUser(data.user, { syncWhatsapp: false });
  if (user.onboardingCompletedAt) {
    let ready = false;
    try {
      await assertAccountReady(user.id);
      ready = true;
    } catch {
      // A completed profile must re-accept newly published policy versions here.
    }
    if (ready) redirect(destination);
  }
  const metadata = data.user.user_metadata ?? {};
  const copy = authCopyForLocale(locale);

  return (
    <main id="main-content" className="grid min-h-screen place-items-center bg-paper px-4 py-10 sm:px-6">
      <section className="w-full max-w-[34rem] rounded-2xl border border-rule bg-white p-6 shadow-soft sm:p-10">
        <TestBrand href={`/${locale}`} responsive={false} />
        <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-crimson">{copy.onboarding.eyebrow}</p>
        <h1 className="site-display mt-3 text-3xl text-charcoal">{copy.onboarding.title}</h1>
        <p className="mt-3 text-sm leading-6 text-muted">{copy.onboarding.description}</p>
        <OnboardingForm locale={locale} destination={destination} initial={{
          name: user.name ?? (typeof metadata.full_name === 'string' ? metadata.full_name : ''),
          whatsapp: user.whatsapp ?? (typeof metadata.whatsapp === 'string' ? metadata.whatsapp : ''),
          wilaya: user.wilaya ?? (typeof metadata.wilaya === 'string' ? metadata.wilaya : ''),
          preferredLocale: user.preferredLocale ?? (typeof metadata.preferred_locale === 'string' ? metadata.preferred_locale : locale),
        }} />
      </section>
    </main>
  );
}
