import { getLocale, getTranslations } from 'next-intl/server';
import ApplicationForm from './ApplicationForm';
import { getFoundingCohortStatus } from '@/lib/cohort';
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
  const details = await getTranslations('Intake');
  const { isFull } = getFoundingCohortStatus();

  return (
    <section id="intake" className="home-section home-intake direct-intake" tabIndex={-1} aria-labelledby="direct-intake-title">
      <div className="wrap direct-intake-grid">
        <div>
          <span id="class-options" className="home-alias" />
          <span id="compare" className="home-alias" />
          <h2 id="direct-intake-title">{t.title}</h2>
          <p className="home-lead">{isFull ? details('closedNote') : details('feeDesc')}</p>
          {!isFull && <>
            <p className="intake-cohort-price"><bdi>{details('fee')}</bdi> <span>{details('feeTitle')}</span></p>
            <ul className="intake-cohort-details">
              <li>{details('feature1')}</li>
              <li>{details('feature2')}</li>
              <li>{details('capacitySummary')}</li>
            </ul>
          </>}
          <p className="intake-marker-line"><mark className="home-marker">{freeApplication[locale]}</mark></p>
        </div>
        <div className="home-form" id="private-lessons">
          <ApplicationForm waitlist={isFull} />
        </div>
      </div>
    </section>
  );
}
