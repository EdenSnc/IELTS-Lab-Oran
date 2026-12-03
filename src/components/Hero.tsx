import { getLocale } from 'next-intl/server';
import Image from 'next/image';
import { landing, landingLocale } from '@/lib/landing-copy';
import { VENUE_NAME } from '@/lib/location';
import { shortIntake } from '@/lib/short-intake-copy';

const visualAlt = {
  en: 'A study desk with a laptop, notebook and yellow highlighter',
  fr: 'Un bureau de révision avec un ordinateur, un carnet et un surligneur jaune',
  ar: 'مكتب للدراسة عليه كمبيوتر محمول ودفتر وقلم تظليل أصفر',
};

export default async function Hero() {
  const locale = landingLocale(await getLocale());
  const t = landing[locale];
  const [before, after] = t.title.split('IELTS');

  return (
    <header id="hero" className="home-hero classic-hero hero" data-enter>
      <div className="wrap classic-hero-layout">
        <div className="classic-hero-copy hero-text">
          <h1>{before}<bdi className="hero-ielts" dir="ltr">IELTS</bdi>{after}</h1>
          <p className="home-lead">{t.heroModes}{' '}<mark className="home-marker hero-marker">{t.heroFormat}</mark></p>
          <a className="home-button" href="#intake">{shortIntake[locale].title}<span aria-hidden="true">↓</span></a>
          <a className="hero-location-link" href="#facility">
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z" />
              <circle cx="12" cy="10" r="2.3" />
            </svg>
            <span><bdi>{VENUE_NAME}</bdi><span aria-hidden="true"> · </span>{t.place}</span>
          </a>
        </div>
        <div className="hero-study-visual">
          <Image src="/ieltslab-study-desk.webp" alt={visualAlt[locale]} width={840} height={1050}
            sizes="(max-width: 760px) 330px, 390px" priority fetchPriority="high" />
        </div>
      </div>
    </header>
  );
}
