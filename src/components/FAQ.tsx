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
    setOpenIndex((current) => (current === index ? null : index));
  };

  const faqs = [
    { q: t('q1'), a: t('a1') },
    { q: t('q2'), a: t('a2') },
    { q: t('q3'), a: t('a3') },
    { q: t('q4'), a: t('a4') },
    { q: t('q5'), a: t('a5') },
    { q: t('q6'), a: t('a6') },
    { q: t('q7'), a: t(isFull ? 'a7Full' : 'a7') },
    { q: t('q8'), a: t('a8') },
  ];

  return (
    <section id="faq" className="home-faq mx-auto mb-12 max-w-4xl px-5 py-16 sm:px-8 sm:py-20 md:px-12">
      <h2 className="mb-10 text-center text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
        {t('title')}
      </h2>
      <div className="flex flex-col gap-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className={`overflow-hidden rounded-[2rem] border bg-white transition-[border-color,box-shadow,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                isOpen
                  ? 'border-crimson/30 shadow-[0_14px_34px_rgba(34,32,30,0.08)]'
                  : 'border-rule/90 shadow-[0_2px_10px_rgba(34,32,30,0.03)] hover:border-charcoal/25 hover:shadow-[0_8px_24px_rgba(34,32,30,0.05)]'
              }`}
            >
              <button
                type="button"
                id={`faq-question-${index}`}
                aria-controls={`faq-answer-${index}`}
                aria-expanded={isOpen}
                onClick={() => toggle(index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-start text-base font-bold text-charcoal transition-colors duration-200 hover:bg-paper/60 focus-visible:outline-offset-[-4px] motion-reduce:transition-none sm:p-6 sm:text-lg"
              >
                <span className="leading-snug">{faq.q}</span>
                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isOpen
                      ? 'border-crimson/20 bg-crimson text-white shadow-sm'
                      : 'border-rule bg-paper text-crimson'
                  }`}
                >
                  <svg
                    className={`h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              </button>
              <div
                id={`faq-answer-${index}`}
                aria-labelledby={`faq-question-${index}`}
                aria-hidden={!isOpen}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div
                    className={`px-5 pb-6 pt-0.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:px-6 sm:pb-7 ${
                      isOpen ? 'translate-y-0 opacity-100' : '-translate-y-1.5 opacity-0'
                    }`}
                  >
                    <p className="border-t border-rule/60 pt-4 text-[15px] font-medium leading-relaxed text-muted sm:text-base">
                      {faq.a}
                      {index === 1 && (
                        <a
                          href={examBooking[locale].url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 block min-h-11 content-center font-semibold text-crimson underline underline-offset-4"
                        >
                          {examBooking[locale].label}
                        </a>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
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
