import { getLocale } from 'next-intl/server';
import Image from 'next/image';
import { landing, landingLocale } from '@/lib/landing-copy';
import { sampleItems } from '@/lib/content/original-reading-sample';
import HeroPracticeQuestion from './HeroPracticeQuestion';

export default async function Hero() {
  const locale = landingLocale(await getLocale());
  const t = landing[locale];

  return (
    <section id="hero" className="home-hero hero" data-enter>
      <div className="wrap home-hero-grid" data-enter>
        <div className="home-hero-copy hero-text">
          <h1>{t.title}</h1>
          <p className="home-lead">{t.lead}</p>
          <p className="home-hero-location"><span aria-hidden="true" />{t.heroLocation}</p>
          <div className="home-hero-actions">
            <a className="home-button" href="#class-options">{t.action}<span aria-hidden="true">↓</span></a>
            <a className="home-link" href={`/sample?locale=${locale}`}>{t.sample}<span aria-hidden="true" className="home-arrow">↗</span></a>
          </div>
        </div>
        <figure className="home-practice hero__media" data-visual>
          <div className="home-practice-title">
            <Image src="/ielts-lab-mark.svg" alt="" loading="eager" width={21} height={21} />
            <span>{t.preview}</span>
          </div>
          <div className="home-practice-body" lang="en" dir="ltr">
            <div className="home-practice-passage">
              <p className="home-practice-label">Reading passage</p>
              <p className="home-practice-passage-title">A trial of longer library hours</p>
              <p>Eastbridge University Library began a six-week trial of extended opening hours. On weekdays, the library stayed open until 10 p.m.</p>
              <p><mark>{sampleItems[1].evidence}</mark> The trial aimed to investigate demand for evening access.</p>
            </div>
            <HeroPracticeQuestion statement={sampleItems[1].statement} correctAnswer={sampleItems[1].answer} />
          </div>
        </figure>
      </div>
    </section>
  );
}
