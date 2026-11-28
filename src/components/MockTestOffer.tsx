import { getLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { landing, landingLocale } from '@/lib/landing-copy';

export default async function MockTestOffer() {
  const locale = landingLocale(await getLocale());
  const t = landing[locale];

  return (
    <section id="mock-test" className="classic-mock" aria-labelledby="classic-mock-title">
      <div className="wrap hero-mock-card classic-mock-card">
        <div>
          <h2 id="classic-mock-title">{t.mockTitle}</h2>
          <p>{t.mockCoverage}{' '}<mark className="home-marker">{t.mockFree}</mark>{' '}{t.mockAccount}</p>
        </div>
        <Link className="hero-mock-action" href="/mock-test/start" rel="nofollow" prefetch={false}>{t.mockAction}<span aria-hidden="true" className="home-arrow">↗</span></Link>
      </div>
    </section>
  );
}
