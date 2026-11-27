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
        <p className="home-lead">{t.lead}</p>
        <p className="home-hero-location"><mark>{t.heroLocation}</mark></p>
        <a className="home-button" href="#intake">{shortIntake[locale].title}<span aria-hidden="true">↓</span></a>
      </div>
    </header>
  );
}
