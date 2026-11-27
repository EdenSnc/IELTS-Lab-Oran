import type { Locale } from '@/lib/seo';
import { landing } from '@/lib/landing-copy';
import PublishedGroupTimes from './PublishedGroupTimes';

export default function ClassOptions({ locale }: { locale: Locale }) {
  const t = landing[locale];
  const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '213780343103').replace(/\D/gu, '');

  return (
    <section id="class-options" className="home-section home-options" tabIndex={-1} aria-labelledby="class-options-title">
      <div className="wrap">
        <h2 id="class-options-title">{t.optionsTitle}</h2>
        <div className="home-options-grid">
          <article className="home-option">
            <div className="home-option-heading">
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="7" r="3" />
                <path d="M3 19v-2.2A3.8 3.8 0 0 1 6.8 13h4.4a3.8 3.8 0 0 1 3.8 3.8V19M16 4.4a3 3 0 0 1 0 5.2M17.7 13a3.8 3.8 0 0 1 3.3 3.8V19" />
              </svg>
              <h3>{t.groupTitle}</h3>
            </div>
            <p>{t.groupOffer}</p>
            <PublishedGroupTimes locale={locale} />
          </article>
          <article id="private-lessons" className="home-option" tabIndex={-1} aria-labelledby="private-lessons-title">
            <div className="home-option-heading">
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="7" r="3.5" />
                <path d="M5 20v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2" />
              </svg>
              <h3 id="private-lessons-title">{t.privateTitle}</h3>
            </div>
            <p>{t.privateOffer}</p>
            <p className="home-option-status">{t.privateTerms}</p>
            <a className="home-option-action" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(t.privateMessage)}`} target="_blank" rel="noopener noreferrer">
              {t.privateAction}<span className="home-arrow" aria-hidden="true">↗</span>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
