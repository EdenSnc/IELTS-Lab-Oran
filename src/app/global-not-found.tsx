import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { headers } from 'next/headers';
import Link from 'next/link';
import { CANONICAL_ORIGIN } from '@/lib/seo';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter-face',
});

export const metadata: Metadata = {
  metadataBase: new URL(CANONICAL_ORIGIN),
  title: '404 - Page Not Found | IELTS Lab Oran',
  description: 'The page you requested could not be found.',
  // Note: Next.js automatically injects <meta name="robots" content="noindex"/>
  // on 404 boundaries; omitting `robots` here avoids emitting duplicate tags.
};

export default async function GlobalNotFound() {
  // Bind to per-request headers so Next.js injects the middleware CSP nonce
  // onto inline RSC bootstrap scripts under enforced 'strict-dynamic' CSP.
  await headers();
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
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
      </body>
    </html>
  );
}
