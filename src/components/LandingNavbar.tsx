'use client';

import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { Link, usePathname } from '@/i18n/routing';
import { landing, landingLocale } from '@/lib/landing-copy';

export default function LandingNavbar() {
  const locale = landingLocale(useLocale());
  const path = usePathname();
  const t = useTranslations('Navbar');
  const copy = landing[locale];
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState('');
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function updateHash() { setHash(window.location.hash); }
    updateHash();
    window.addEventListener('hashchange', updateHash);
    return () => window.removeEventListener('hashchange', updateHash);
  }, []);

  const links = <>
    <Link href="/#class-options" onClick={() => setOpen(false)}>{copy.classNav}</Link>
    <Link href="/mock-test" onClick={() => setOpen(false)}>{t('mockTest')}</Link>
    <Link href="/articles" onClick={() => setOpen(false)}>{t('articles')}</Link>
  </>;

  const languages = <div className="home-languages">
    {(['en', 'fr', 'ar'] as const).map((language) => (
      <Link key={language} href={`${path}${hash}`} locale={language} hrefLang={language} lang={language}
        aria-current={language === locale ? 'page' : undefined} onClick={() => setOpen(false)}>
        {language === 'ar' ? 'عربي' : language.toUpperCase()}
      </Link>
    ))}
  </div>;

  return (
    <header className="home-header nav" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) { setOpen(false); trigger.current?.focus(); }
    }}>
      <nav className="wrap home-nav" aria-label={copy.navigation}>
        <Link href="/" className="home-logo nav__logo" aria-label="IELTS Lab Oran">
          <Image src="/ielts-lab-mark.svg" alt="" loading="eager" width={34} height={34} />
          <span dir="ltr">IELTS Lab <strong>Oran</strong></span>
        </Link>
        <div className="home-nav-links">{links}</div>
        <div className="home-nav-end">
          {languages}
          <button ref={trigger} type="button" className="home-menu-button" aria-expanded={open}
            aria-controls="home-mobile-menu" aria-label={t('toggleMenu')} onClick={() => setOpen(!open)}>
            <span aria-hidden="true">{open ? '×' : '☰'}</span>
          </button>
        </div>
        <div id="home-mobile-menu" className="home-mobile-menu" hidden={!open}>{links}</div>
      </nav>
    </header>
  );
}
