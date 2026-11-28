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
    <section id="faq" className="home-faq mx-auto mb-12 max-w-4xl px-5 py-16 sm:px-8 md:px-12">
      <h2 className="text-3xl font-extrabold text-center mb-10 tracking-tight uppercase text-charcoal">{t('title')}</h2>
      <div className="flex flex-col gap-4">
        {faqs.map((faq, index) => (
          <div key={index} className="bg-surface rounded-[2rem] border border-gray-200/80 overflow-hidden transition-all duration-300">
            <button
              type="button"
              id={`faq-question-${index}`}
              aria-controls={`faq-answer-${index}`}
              aria-expanded={openIndex === index}
              onClick={() => toggle(index)}
              className="w-full text-start font-bold text-lg text-charcoal flex justify-between items-center gap-4 p-5 sm:p-6 hover:bg-gray-50 focus-visible:outline-offset-[-4px] transition-colors motion-reduce:transition-none"
            >
              <span>{faq.q}</span>
              <svg
                className={`w-5 h-5 text-crimson shrink-0 transition-transform duration-300 motion-reduce:transition-none ${openIndex === index ? 'rotate-180' : ''}`}
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
              </svg>
            </button>
            <div id={`faq-answer-${index}`} aria-labelledby={`faq-question-${index}`} aria-hidden={openIndex !== index} inert={openIndex !== index} className={`grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none ${openIndex === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="min-h-0 overflow-hidden">
                <p className="px-5 pb-5 sm:px-6 sm:pb-6 text-gray-700 leading-relaxed font-medium">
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
