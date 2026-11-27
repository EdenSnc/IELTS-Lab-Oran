'use client';

import Link from 'next/link';
import { useTestStore } from '@/lib/store/useTestStore';
import { scoreOriginalReadingSample } from '@/lib/content/original-reading-sample';
import { landing } from '@/lib/landing-copy';
import { shortIntake } from '@/lib/short-intake-copy';
import type { Locale } from '@/lib/seo';

const copy = {
  en: { title: 'Your Reading sample results', score: 'Correct answers', note: 'This short exercise does not estimate an IELTS band.', answer: 'Answer' },
  fr: { title: 'Vos résultats à l’exercice de Reading', score: 'Bonnes réponses', note: 'Cet exercice court ne prédit pas votre note à l’IELTS.', answer: 'Réponse' },
  ar: { title: 'نتيجتك في تمرين القراءة', score: 'الإجابات الصحيحة', note: 'لا يقدّر هذا التمرين القصير درجتك في اختبار IELTS.', answer: 'الإجابة' },
};

export default function FreeSampleResults({ locale }: { locale: Locale }) {
  const answers = useTestStore((state) => state.answers.reading);
  const result = scoreOriginalReadingSample(answers);
  const t = copy[locale];
  return (
    <main dir={locale === 'ar' ? 'rtl' : 'ltr'} lang={locale} className="mx-auto min-h-screen max-w-3xl px-5 py-12">
      <h1 className="text-3xl font-semibold">{t.title}</h1>
      <p className="mt-4 text-lg">{t.score} <bdi dir="ltr">{result.correct} / {result.total}</bdi></p>
      <p className="mt-2 text-gray-700">{t.note}</p>
      <ol className="my-8 space-y-3">
        {result.items.map((item) => (
          <li key={item.number} className="rounded-xl border border-black/15 p-4" dir="ltr" lang="en">
            <p className="font-semibold">{item.number}. {item.statement}</p>
            <p>{t.answer} <b>{item.answer}</b>{item.selected ? ` · ${item.selected === item.answer ? '✓' : '×'} ${item.selected}` : ''}</p>
            <p className="mt-2 text-sm text-gray-700">{item.explanation}</p>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap gap-4">
        <Link href={`/${locale}/mock-test`} className="inline-flex min-h-11 items-center rounded-lg bg-[#c4162c] px-4 text-white">{landing[locale].mockAction}</Link>
        <Link href={`/${locale}#intake`} className="inline-flex min-h-11 items-center underline">{shortIntake[locale].title}</Link>
      </div>
    </main>
  );
}
