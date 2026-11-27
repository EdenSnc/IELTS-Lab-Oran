import { getLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { landing, landingLocale } from '@/lib/landing-copy';

const modules = {
  en: ['Listening with timed playback', 'Reading with passage highlights', 'Writing with saved responses'],
  fr: ['Listening avec lecture audio chronométrée', 'Reading avec surlignage du texte', 'Writing avec réponses enregistrées'],
  ar: ['الاستماع مع تشغيل صوتي محدّد الوقت', 'القراءة مع تظليل النص', 'الكتابة مع حفظ الإجابات'],
};

export default async function MockTestOffer() {
  const locale = landingLocale(await getLocale());
  const t = landing[locale];

  return (
    <section id="mock-test" className="home-section home-mock">
      <div className="wrap home-intake-grid">
        <div>
        <h2>{t.mockTitle}</h2>
        <p className="home-lead">{t.mockLead}</p>
        <div className="home-hero-actions">
          <Link className="home-button" href="/mock-test">{t.mockAction}<span aria-hidden="true" className="home-arrow">↗</span></Link>
          <a className="home-link" href={`/sample?locale=${locale}`}>{t.sample}</a>
        </div>
        </div>
        <ul className="home-mock-modules" role="list">
          {modules[locale].map((module) => <li key={module}>{module}</li>)}
        </ul>
      </div>
    </section>
  );
}
