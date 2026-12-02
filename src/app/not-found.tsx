import Link from 'next/link';
import { CANONICAL_ORIGIN } from '@/lib/seo';
import './globals.css';

export const metadata = {
  metadataBase: new URL(CANONICAL_ORIGIN),
  title: '404 - Page Not Found | IELTS Lab Oran',
  description: 'The page you requested could not be found.',
  robots: { index: false, follow: false },
};

export default function RootNotFound() {
  return (
    <main id="main-content" className="min-h-screen bg-paper text-charcoal flex flex-col items-center justify-center p-6 text-center antialiased">
      <div className="max-w-md w-full bg-white rounded-2xl p-8 md:p-10 shadow-soft border border-rule flex flex-col items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-crimson/10 text-crimson flex items-center justify-center font-black text-2xl">
          404
        </div>
        <h1 className="site-display text-3xl text-charcoal">
          Page Not Found
        </h1>
        <p className="text-muted font-medium leading-relaxed">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full justify-center mt-2">
          <Link
            href="/en"
            className="site-btn-primary"
          >
            English Homepage
          </Link>
          <Link
            href="/fr"
            className="site-btn-secondary"
          >
            Accueil (FR)
          </Link>
          <Link
            href="/ar"
            className="site-btn-secondary"
          >
            الرئيسية (AR)
          </Link>
        </div>
      </div>
    </main>
  );
}
