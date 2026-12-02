'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';

const examBooking = {
  en: { url: 'https://www.britishcouncil.dz/en/exam/ielts/book-test', label: 'Official booking and payment instructions' },
  fr: { url: 'https://www.britishcouncil.dz/fr/examen/ielts/reserver-examen', label: 'Consignes officielles de réservation et de paiement' },
  ar: { url: 'https://www.britishcouncil.dz/exam/ielts/book-test', label: 'تعليمات الحجز والدفع الرسمية' },
};

export default function FAQ({ isFull = false }: { isFull?: boolean }) {
  const t = useTranslations('FAQ');
  const rawLocale = useLocale();
  const locale = rawLocale === 'fr' || rawLocale === 'ar' ? rawLocale : 'en';
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    { q: t('q1'), a: t('a1') },
    { q: t('q2'), a: t('a2') },
    { q: t('q3'), a: t('a3') },
    { q: t('q4'), a: t('a4') },
    { q: t('q5'), a: t('a5') },
    { q: t('q6'), a: t('a6') },
    { q: t('q7'), a: t(isFull ? 'a7Full' : 'a7') },
  ];

  return (
    <section id="faq" className="home-section home-faq">
      <div className="wrap">
        <h2 className="site-display mb-8 text-charcoal">{t('title')}</h2>
        <div className="flex max-w-4xl flex-col gap-3">
          {faqs.map((faq, index) => (
            <div key={index} className="overflow-hidden rounded-2xl border border-rule bg-paper transition-colors duration-200">
              <button
                type="button"
                id={`faq-question-${index}`}
                aria-controls={`faq-answer-${index}`}
                aria-expanded={openIndex === index}
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between gap-4 p-5 text-start text-base font-bold text-charcoal transition-colors hover:bg-white/70 focus-visible:outline-offset-[-4px] motion-reduce:transition-none sm:p-6 sm:text-lg"
              >
                <span>{faq.q}</span>
                <svg
                  className={`h-5 w-5 shrink-0 text-crimson transition-transform duration-300 motion-reduce:transition-none ${openIndex === index ? 'rotate-180' : ''}`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                </svg>
              </button>
              <div id={`faq-answer-${index}`} aria-labelledby={`faq-question-${index}`} aria-hidden={openIndex !== index} inert={openIndex !== index} className={`grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none ${openIndex === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="min-h-0 overflow-hidden">
                  <p className="px-5 pb-5 font-medium leading-relaxed text-muted sm:px-6 sm:pb-6">
                    {faq.a}
                    {index === 1 && <a href={examBooking[locale].url} target="_blank" rel="noopener noreferrer"
                      className="mt-1 block min-h-11 content-center font-semibold text-crimson underline underline-offset-4">
                      {examBooking[locale].label}
                    </a>}
                  </p>
                </div>
              </div>
            </div>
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
