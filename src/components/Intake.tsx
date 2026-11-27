import { getLocale, getTranslations } from 'next-intl/server';
import ApplicationForm from './ApplicationForm';
import { landing, landingLocale } from '@/lib/landing-copy';
import { VENUE_MAP_URL, VENUE_PLUS_CODE } from '@/lib/location';

export default async function Intake() {
  const locale = landingLocale(await getLocale());
  const t = landing[locale];
  const bypass = await getTranslations('Bypass');
  return (
    <section id="intake" className="home-section home-intake" tabIndex={-1}>
      <div className="wrap home-intake-grid">
        <div>
          <span id="compare" className="home-alias" /><h2>{t.next}</h2>
          <p className="home-lead">{t.nextLead}</p>
          <div className="home-detail" id="facility">
            <h3>{t.directions}</h3>
            <a className="home-link" href={VENUE_MAP_URL} target="_blank" rel="noopener noreferrer">
              {t.place} <bdi dir="ltr">{VENUE_PLUS_CODE}</bdi><span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="home-detail">
            <h3>{t.after}</h3>
            <p>{t.afterText}</p>
          </div>
          <a className="home-link home-private-link" href="#private-lessons">
            {t.privateFromGroup}<span aria-hidden="true">↑</span>
          </a>
          <a className="home-link home-whatsapp" href={`https://wa.me/${(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '213780343103').replace(/\D/gu, '')}?text=${encodeURIComponent(bypass('waMessage'))}`} target="_blank" rel="noopener noreferrer">{t.whatsapp}<span aria-hidden="true">↗</span></a>
        </div>
        <div className="home-form"><ApplicationForm waitlist /></div>
      </div>
    </section>
  );
}
