import { getLocale } from 'next-intl/server';
import ShortApplicationForm from './ShortApplicationForm';
import { landingLocale } from '@/lib/landing-copy';
import { shortIntake } from '@/lib/short-intake-copy';

const freeApplication = {
  en: 'Free to apply',
  fr: 'Demande gratuite',
  ar: 'التقديم مجاني',
};

export default async function Intake() {
  const locale = landingLocale(await getLocale());
  const t = shortIntake[locale];
  const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '213780343103').replace(/\D/gu, '');

  return (
    <section id="intake" className="home-section home-intake direct-intake" tabIndex={-1} aria-labelledby="direct-intake-title">
      <div className="wrap direct-intake-grid">
        <div>
          <span id="class-options" className="home-alias" />
          <span id="compare" className="home-alias" />
          <h2 id="direct-intake-title">{t.title}</h2>
          <p className="home-lead">{t.lead}</p>
          <p className="intake-marker-line"><mark className="home-marker">{freeApplication[locale]}</mark></p>
        </div>
        <div className="home-form" id="private-lessons">
          <ShortApplicationForm locale={locale} whatsappUrl={`https://wa.me/${whatsapp}`} />
        </div>
      </div>
    </section>
  );
}
