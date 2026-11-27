import { getLocale } from 'next-intl/server';
import { landing, landingLocale } from '@/lib/landing-copy';
import { shortIntake } from '@/lib/short-intake-copy';

export default async function Hero() {
  const locale = landingLocale(await getLocale());
  const t = landing[locale];
  const [before, after] = t.title.split('IELTS');

  return (
    <header id="hero" className="home-hero classic-hero hero" data-enter>
      <div className="wrap classic-hero-copy hero-text">
        <h1>{before}<bdi className="hero-ielts" dir="ltr">IELTS</bdi>{after}</h1>
        <p className="home-lead">{t.heroModes}{' '}<mark className="home-marker hero-marker">{t.heroFormat}</mark></p>
        <a className="home-button" href="#intake">{shortIntake[locale].title}<span aria-hidden="true">↓</span></a>
        <a className="hero-location-link" href="#facility">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z" />
            <circle cx="12" cy="10" r="2.3" />
          </svg>
          {t.place}
        </a>
      </div>
    </header>
  );
}
