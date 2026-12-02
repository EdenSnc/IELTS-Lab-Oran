'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import Image from 'next/image';
import type { AuthChangeEvent, Session } from '@supabase/supabase-js';

const SUPABASE_AUTH_COOKIE_PATTERN = /(?:^|;\s*)sb-[^=;]+-auth-token/u;

const homeLinks = {
  en: { instructor: 'Instructor', location: 'Location', navigation: 'Main navigation' },
  fr: { instructor: 'Formateur', location: 'Lieu', navigation: 'Navigation principale' },
  ar: { instructor: 'المدرّب', location: 'الموقع', navigation: 'التنقل الرئيسي' },
};

export default function Navbar({ landing = true }: { landing?: boolean } = {}) {
  const t = useTranslations('Navbar');
  const locale = useLocale();
  const pathname = usePathname();
  const home = homeLinks[locale === 'ar' || locale === 'fr' ? locale : 'en'];
  const [hash, setHash] = useState('');
  const trigger = useRef<HTMLButtonElement>(null);
  const shell = useRef<HTMLDivElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const unsubscribeRef = useRef<(() => void) | undefined>(undefined);

  useEffect(() => {
    if (!mobileOpen) return;
    const closeOnOutside = (event: PointerEvent) => {
      if (!shell.current?.contains(event.target as Node)) setMobileOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener('pointerdown', closeOnOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const update = () => setHash(window.location.hash);
    update();
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, [pathname]);

  useEffect(() => {
    return () => {
      unsubscribeRef.current?.();
      unsubscribeRef.current = undefined;
    };
  }, []);

  useEffect(() => {
    // Avoid downloading @supabase/supabase-js on public marketing visits
    // unless a Supabase auth cookie is actually present in the browser.
    if (typeof document === 'undefined') return;
    if (!SUPABASE_AUTH_COOKIE_PATTERN.test(document.cookie)) {
      return;
    }
    if (unsubscribeRef.current) return;

    let cancelled = false;

    void import('@/lib/supabase/browser').then(({ createSupabaseBrowserClient }) => {
      if (cancelled || unsubscribeRef.current) return;
      const client = createSupabaseBrowserClient();
      void client.auth.getSession().then(({ data }: { data: { session: Session | null } }) => {
        if (!cancelled) setSignedIn(Boolean(data.session));
      });
      const { data } = client.auth.onAuthStateChange((_event: AuthChangeEvent, session: Session | null) => {
        if (!cancelled) setSignedIn(Boolean(session));
      });
      unsubscribeRef.current = () => data.subscription.unsubscribe();
    });

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return (
    <div ref={shell} className="fixed inset-x-0 top-3 z-40 mx-auto w-[calc(100%-2rem)] max-w-5xl min-[960px]:top-6">
      <nav aria-label={home.navigation} className="home-original-nav flex items-center justify-between gap-2 rounded-full border border-rule bg-white/95 px-2 py-1.5 shadow-soft backdrop-blur-lg min-[960px]:gap-4 min-[960px]:px-4">
        {/* Logo */}
        <div className="flex h-9 shrink-0 items-center">
          <Link href="/" onClick={() => setMobileOpen(false)} className="group flex h-11 items-center gap-1.5 ps-1.5 min-[960px]:gap-2">
            <Image src="/ielts-lab-mark.svg" alt={t('logoAlt')} width={32} height={32} loading="eager" className="h-8 w-8 object-contain" />
            <span className="hidden whitespace-nowrap text-xs font-bold tracking-tight text-charcoal transition-colors group-hover:text-crimson min-[375px]:block sm:text-sm">{t('title')}</span>
          </Link>
        </div>

        {/* Center Links - Desktop only */}
        <div className="hidden h-9 items-center gap-4 whitespace-nowrap text-xs font-bold uppercase tracking-wide text-muted min-[960px]:flex xl:gap-6 [&>a]:inline-flex [&>a]:h-11 [&>a]:items-center">
          <Link href={landing ? "/#instructor" : "/#methodology"} className="hover:text-charcoal transition-colors">{landing ? home.instructor : t('methodology')}</Link>
          <Link href="/articles" className="hover:text-charcoal transition-colors">{t('articles')}</Link>
          <Link href="/mock-test" className="hover:text-charcoal transition-colors">{t('mockTest')}</Link>
          {landing && <Link href="/#faq" className="hover:text-charcoal transition-colors">{t('faq')}</Link>}
          <Link href={landing ? "/#facility" : "/#faq"} className="hover:text-charcoal transition-colors">{landing ? home.location : t('faq')}</Link>
        </div>

        {/* The 36px row holds compact surfaces inside 44px hit areas. */}
        <div className="flex h-9 shrink-0 items-center gap-1 pe-0.5 sm:gap-2">
          {/* Language switcher - sm and up */}
          <div className="hidden h-[34px] items-center rounded-full border border-rule bg-paper p-0.5 min-[640px]:flex">
            {(['en', 'fr', 'ar'] as const).map((language) => (
              <Link key={language} href={`${pathname}${hash}`} locale={language}
                aria-current={locale === language ? 'page' : undefined}
                className={`inline-flex h-11 items-center rounded-full text-[10px] font-bold ${locale === language ? 'pointer-events-none' : 'text-muted hover:text-charcoal'}`}>
                <span className={`inline-flex h-7 items-center rounded-full px-3 ${locale === language ? 'bg-charcoal text-white shadow-sm' : ''}`}>
                  {language.toUpperCase()}
                </span>
              </Link>
            ))}
          </div>
          <Link href="/#intake" onClick={() => setMobileOpen(false)} className="group inline-flex h-11 items-center rounded-full">
            <span className="inline-flex h-[34px] items-center whitespace-nowrap rounded-full bg-charcoal px-3 text-[11px] font-bold text-white transition-colors group-hover:bg-crimson min-[960px]:px-5 min-[960px]:text-xs">
              {t('applyNow')}
            </span>
          </Link>
          <Link
            href="/account"
            onClick={() => setMobileOpen(false)}
            rel="nofollow"
            className="group grid size-11 shrink-0 place-items-center rounded-full text-charcoal"
            aria-label={`${t('account')}${signedIn ? t('signedInSuffix') : ''}`}
            title={signedIn ? t('signedInTitle') : t('account')}
          >
            <span aria-hidden="true" className="relative grid size-9 place-items-center rounded-full border border-rule bg-paper transition-colors group-hover:border-charcoal/40 group-hover:bg-white">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15.75 6.75a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.25a7.5 7.5 0 0 1 15 0" />
              </svg>
              {signedIn && <span className="absolute end-0.5 top-0.5 h-2 w-2 rounded-full border-2 border-white bg-emerald-500" />}
            </span>
          </Link>
          {/* Hamburger - mobile only */}
          <button
            type="button"
            ref={trigger}
            onClick={() => setMobileOpen(open => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={t('toggleMenu')}
            className="group grid size-11 shrink-0 place-items-center rounded-full text-charcoal min-[960px]:hidden"
          >
            <span aria-hidden="true" className="grid size-9 place-items-center rounded-full border border-rule bg-paper transition-colors group-hover:border-charcoal/40 group-hover:bg-white">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={mobileOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      <nav
        id="mobile-nav-menu"
        aria-label={t('toggleMenu')}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        className={`absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-3xl transition-all duration-200 ease-out motion-reduce:transition-none min-[960px]:hidden ${
          mobileOpen
            ? 'visible opacity-100 translate-y-0 pointer-events-auto'
            : 'invisible opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <div className="bg-white/95 backdrop-blur-lg border border-rule shadow-xl rounded-3xl p-4 flex flex-col gap-1">
          <Link href={landing ? "/#instructor" : "/#methodology"} onClick={() => setMobileOpen(false)} className="text-sm font-bold text-muted uppercase tracking-wide px-4 py-3 rounded-2xl hover:bg-paper hover:text-charcoal transition-colors">
            {landing ? home.instructor : t('methodology')}
          </Link>
          <Link href="/articles" onClick={() => setMobileOpen(false)} className="text-sm font-bold text-muted uppercase tracking-wide px-4 py-3 rounded-2xl hover:bg-paper hover:text-charcoal transition-colors">
            {t('articles')}
          </Link>
          <Link href="/mock-test" onClick={() => setMobileOpen(false)} className="text-sm font-bold text-muted uppercase tracking-wide px-4 py-3 rounded-2xl hover:bg-paper hover:text-charcoal transition-colors">
            {t('mockTest')}
          </Link>
          {landing && <Link href="/#faq" onClick={() => setMobileOpen(false)} className="text-sm font-bold text-muted uppercase tracking-wide px-4 py-3 rounded-2xl hover:bg-paper hover:text-charcoal transition-colors">
            {t('faq')}
          </Link>}
          <Link href={landing ? "/#facility" : "/#faq"} onClick={() => setMobileOpen(false)} className="text-sm font-bold text-muted uppercase tracking-wide px-4 py-3 rounded-2xl hover:bg-paper hover:text-charcoal transition-colors">
            {landing ? home.location : t('faq')}
          </Link>
          <div className="border-t border-rule pt-3 mt-1 flex items-center justify-center gap-2">
            <Link href={`${pathname}${hash}`} locale="en" onClick={() => setMobileOpen(false)} className={`inline-grid min-h-11 min-w-11 place-items-center rounded-full border text-xs font-bold ${locale === 'en' ? 'bg-charcoal text-white border-charcoal' : 'text-muted border-rule hover:border-charcoal'}`}>EN</Link>
            <Link href={`${pathname}${hash}`} locale="fr" onClick={() => setMobileOpen(false)} className={`inline-grid min-h-11 min-w-11 place-items-center rounded-full border text-xs font-bold ${locale === 'fr' ? 'bg-charcoal text-white border-charcoal' : 'text-muted border-rule hover:border-charcoal'}`}>FR</Link>
            <Link href={`${pathname}${hash}`} locale="ar" onClick={() => setMobileOpen(false)} className={`inline-grid min-h-11 min-w-11 place-items-center rounded-full border text-xs font-bold ${locale === 'ar' ? 'bg-charcoal text-white border-charcoal' : 'text-muted border-rule hover:border-charcoal'}`}>AR</Link>
          </div>
        </div>
      </nav>
    </div>
  );
}
