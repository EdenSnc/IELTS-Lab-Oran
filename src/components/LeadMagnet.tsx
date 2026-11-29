import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';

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
          <Link className="hero-mock-action" href="/mock-test/start" rel="nofollow" prefetch={false}>
            {t('cta')}<span aria-hidden="true" className="home-arrow">↗</span>
          </Link>
          <Link className="home-link" href="/articles/how-to-register-algeria">{t('second')}</Link>
        </div>
      </div>
    </section>
  );
}
