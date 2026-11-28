import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';

const OFFICIAL_PRACTICE = 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests';

export default async function LeadMagnet() {
  const t = await getTranslations('PrepResources');
  return (
    <section id="lead-magnet" className="home-section" aria-labelledby="prep-resources-title">
      <div className="wrap prep-resources-card">
        <div>
          <h2 id="prep-resources-title">{t('title')}</h2>
          <p className="home-lead">{t('subtitle')}</p>
          <p>{t('description')}</p>
        </div>
        <div className="prep-resources-actions">
          <a className="hero-mock-action" href={OFFICIAL_PRACTICE} target="_blank" rel="noopener noreferrer">
            {t('cta')}<span aria-hidden="true" className="home-arrow">↗</span>
          </a>
          <Link className="home-link" href="/articles/how-to-register-algeria">{t('second')}</Link>
        </div>
      </div>
    </section>
  );
}
