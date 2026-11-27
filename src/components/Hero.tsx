import { getLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { landing, landingLocale } from '@/lib/landing-copy';
import { shortIntake } from '@/lib/short-intake-copy';

const mockAccount = {
  en: 'Free to take. An account saves your attempt and results.',
  fr: 'Accessible gratuitement. Votre compte conserve votre tentative et vos résultats.',
  ar: 'المعاينة مجانية. يحتفظ حسابك بمحاولتك ونتائجك.',
};

const sections = {
  en: ['Listening', 'Reading', 'Writing'],
  fr: ['Listening', 'Reading', 'Writing'],
  ar: ['الاستماع', 'القراءة', 'الكتابة'],
};

export default async function Hero() {
  const locale = landingLocale(await getLocale());
  const t = landing[locale];
  const [before, after] = t.title.split('IELTS');

  return (
    <section id="hero" className="home-hero hero" data-enter>
      <div className="wrap home-hero-grid">
        <div className="home-hero-copy hero-text">
          <h1>{before}<bdi className="hero-ielts" dir="ltr">IELTS</bdi>{after}</h1>
          <p className="home-lead">{t.lead}</p>
          <p className="home-hero-location"><mark>{t.heroLocation}</mark></p>
          <div className="home-hero-actions">
            <a className="home-button" href="#intake">{shortIntake[locale].title}<span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <article id="mock-test" className="hero-mock-card hero__media">
          <h2>{t.mockTitle}</h2>
          <p>{mockAccount[locale]}</p>
          <ul className="hero-mock-parts" role="list">
            {sections[locale].map(part => <li key={part}>{part}</li>)}
          </ul>
          <Link className="hero-mock-action" href="/mock-test">{t.mockAction}<span aria-hidden="true" className="home-arrow">↗</span></Link>
        </article>
      </div>
    </section>
  );
}
