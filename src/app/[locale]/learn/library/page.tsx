import { notFound, redirect } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { Link } from '@/i18n/routing';
import { FREE_RESOURCES_SLUG } from '@/lib/free-ielts-resources';
import { landingLocale } from '@/lib/landing-copy';
import { books, bookLibraryAvailable } from '@/lib/library/catalog';
import { BOOK_LIBRARY_PATH } from '@/lib/library/paths';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';
export const metadata = { robots: { index: false, follow: false } };

const copy = {
  en: { title: 'Cambridge IELTS book library', download: 'Download PDF', article: 'Back to the study guide' },
  fr: { title: 'Bibliothèque Cambridge IELTS', download: 'Télécharger le PDF', article: 'Retour au guide' },
  ar: { title: 'مكتبة كتب كامبريدج آيلتس', download: 'حمّل PDF', article: 'ارجع لدليل التحضير' },
};

export default async function BookLibrary({ params }: { params: Promise<{ locale: string }> }) {
  if (!bookLibraryAvailable()) notFound();
  const locale = landingLocale((await params).locale);
  const client = await createSupabaseServerClient();
  const { data: { user }, error } = await client.auth.getUser();
  if (error || !user) {
    redirect('/' + locale + '/auth/sign-up?' + new URLSearchParams({ next: '/' + locale + BOOK_LIBRARY_PATH }));
  }
  const t = copy[locale];

  return (
    <>
      <Navbar />
      <main id="main-content" className="wrap mx-auto w-full max-w-3xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        <Link href={'/articles/' + FREE_RESOURCES_SLUG} className="inline-flex min-h-11 items-center font-semibold text-crimson underline">{t.article}</Link>
        <h1 className="site-display mt-3 text-4xl text-charcoal">{t.title}</h1>
        {(['academic', 'general'] as const).map((group) => (
          <section key={group} className="mt-8">
            <h2 className="text-xl font-bold text-charcoal"><bdi>{group === 'academic' ? 'Academic' : 'General Training'}</bdi></h2>
            <ul className="mt-3 divide-y divide-rule border-y border-rule">
              {books.filter((book) => book.group === group).map((book) => (
                <li key={book.id} className="flex flex-wrap items-center justify-between gap-x-4">
                  <span className="py-2"><bdi>{book.title}</bdi></span>
                  <a href={'/api/library/' + book.id} aria-label={t.download + ' · ' + book.title} className="inline-flex min-h-11 items-center font-semibold text-crimson underline">{t.download}</a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </>
  );
}
