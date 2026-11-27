import { getLocale, getTranslations } from 'next-intl/server';
import { landingLocale } from '@/lib/landing-copy';

export default async function FAQ() {
  const [rawLocale, t] = await Promise.all([getLocale(), getTranslations('FAQ')]);
  const locale = landingLocale(rawLocale);
  const faqs = [
    { q: t('q1'), a: t('a1') },
    { q: t('q2'), a: t('a2') },
    { q: t('q3'), a: t('a3') },
    { q: t('q4'), a: t('a4') },
    { q: t('q5'), a: t('a5') },
    { q: t('q6'), a: t('a6') },
    { q: t('q7'), a: t('a7') },
  ];

  return (
    <section id="faq" className="home-section home-faq">
      <div className="wrap">
        <h2>{t('title')}</h2>
        <div className="home-questions">
          {faqs.map((faq, index) => (
            <details key={faq.q} name="home-faq" open={index === 0}>
              <summary>
                {faq.q}
                <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none"
                  stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 8 5 5 5-5" />
                </svg>
              </summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>

      {/* Schema.org FAQPage JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            inLanguage: locale,
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: f.a,
              },
            })),
          }).replace(/</g, '\\u003c'),
        }}
      />
    </section>
  );
}
