import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AuthForm, { type AuthMode } from '@/components/auth/AuthForm';
import { authCopyForLocale, authErrorMessage } from '@/components/auth/auth-copy';
import { getEnabledAuthProviders } from '@/lib/supabase/auth-providers';
import { adminReturnPath } from '@/lib/admin/navigation';
import { landingLocale } from '@/lib/landing-copy';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

const MODES = new Set<AuthMode>(['sign-in', 'sign-up', 'forgot-password', 'update-password']);
const localMockStatus = {
  en: {
    title: 'Mock attempts are switched off in this local preview',
    detail: 'You can review the account form below. Starting the full mock locally requires a running account service and an approved copy of the test.',
  },
  fr: {
    title: 'Le lancement du test blanc est désactivé dans cet aperçu local',
    detail: 'Vous pouvez consulter le formulaire de compte ci-dessous. Pour lancer le test complet en local, il faut un service de comptes actif et une copie validée du test.',
  },
  ar: {
    title: 'بدء الاختبار التجريبي معطّل في هذه المعاينة المحلية',
    detail: 'تقدر تشوف استمارة الحساب أدناه. تشغيل الاختبار الكامل محليًا يتطلّب خدمة حسابات تعمل ونسخة معتمدة من الاختبار.',
  },
};

export default async function AuthPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; mode: string }>;
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const { locale, mode } = await params;
  if (!MODES.has(mode as AuthMode)) notFound();
  const providers = await getEnabledAuthProviders();
  const { error, next } = await searchParams;
  const copy = authCopyForLocale(locale);
  const forMock = next === `/${locale}/mock-test`;
  const localStatus = forMock && process.env.IELTSLAB_LOCAL_PREVIEW === '1' && process.env.ATTEMPTS_ENABLED === 'false'
    ? localMockStatus[landingLocale(locale)]
    : null;

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#f5f5f3] px-4 py-10 sm:px-6 sm:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crimson/35 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-crimson/[0.055] blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-black/[0.035] blur-3xl" />
      <div className="relative z-10 mx-auto w-full max-w-[31rem]">
        {localStatus && (
          <div role="status" className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-charcoal">
            <p className="font-semibold">{localStatus.title}</p>
            <p className="mt-1">{localStatus.detail}</p>
          </div>
        )}
        <AuthForm
          locale={locale}
          mode={mode as AuthMode}
          providers={providers}
          continueTo={forMock ? next : mode === 'sign-in' ? adminReturnPath(next, locale) : undefined}
          initialMessage={error ? authErrorMessage(locale, error) : undefined}
        />
        <p className="mx-auto mt-6 max-w-md text-center text-xs leading-5 text-black/40">
          {copy.secureAccess}
        </p>
      </div>
    </main>
  );
}
