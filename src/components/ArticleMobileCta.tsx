'use client';

import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { COURSE_PRICE_DZD } from '@/lib/seo';

export default function ArticleMobileCta({ isFull = false }: { isFull?: boolean }) {
  const rawLocale = useLocale();
  const locale = rawLocale === 'fr' || rawLocale === 'ar' ? rawLocale : 'en';
  const price = COURSE_PRICE_DZD;

  const formattedNumber =
    locale === 'ar'
      ? new Intl.NumberFormat('ar-DZ').format(price)
      : locale === 'fr'
        ? new Intl.NumberFormat('fr-FR').format(price)
        : new Intl.NumberFormat('en-US').format(price);

  const copy = {
    en: {
      subtitle: isFull
        ? 'Next cohort · Oran'
        : `${formattedNumber} DA · first cohort`,
      cta: 'APPLY NOW',
    },
    fr: {
      subtitle: isFull
        ? 'Prochain groupe · Oran'
        : `${formattedNumber} DA · premier groupe`,
      cta: 'POSTULER',
    },
    ar: {
      subtitle: isFull
        ? 'المجموعة القادمة · وهران'
        : `${formattedNumber} دج · المجموعة الأولى`,
      cta: 'سجّل الآن',
    },
  }[locale];

  return (
    <aside
      aria-label="IELTS Lab Oran"
      className="md:hidden fixed bottom-0 inset-x-0 w-full bg-white/95 backdrop-blur-lg border-t border-rule p-4 z-50 shadow-up flex justify-between items-center"
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
    >
      <div>
        <div className="text-sm font-bold text-charcoal">IELTS Lab Oran</div>
        <div className="text-xs text-crimson font-semibold">{copy.subtitle}</div>
      </div>
      <Link
        href="/#intake"
        className="site-btn-primary px-5 py-2.5 text-sm shadow-glow"
      >
        {copy.cta}
      </Link>
    </aside>
  );
}
