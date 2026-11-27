'use client';

import { useRef, useState, type FormEvent } from 'react';
import type { Locale } from '@/lib/seo';

const copy = {
  en: { title: 'Report a problem', category: 'Category', bug: 'Technical problem', accuracy: 'Question or answer inaccuracy', general: 'General feedback', description: 'What happened?', contact: 'Email (optional)', privacy: 'Include only the details you want to share. Your answers and contact details are never attached automatically.', send: 'Send report', close: 'Close', success: 'Report received.', failed: 'Your report could not be saved. Please try again.', limited: 'Too many reports. Try again later.' },
  fr: { title: 'Signaler un problème', category: 'Catégorie', bug: 'Problème technique', accuracy: 'Erreur dans une question ou une réponse', general: 'Commentaire général', description: 'Que s’est-il passé ?', contact: 'E-mail (facultatif)', privacy: 'Indiquez uniquement les détails que vous souhaitez partager. Vos réponses et coordonnées ne sont pas jointes automatiquement.', send: 'Envoyer le signalement', close: 'Fermer', success: 'Signalement reçu.', failed: 'Le signalement n’a pas pu être enregistré. Réessayez.', limited: 'Trop de signalements. Réessayez plus tard.' },
  ar: { title: 'أبلِغ عن مشكلة', category: 'الفئة', bug: 'مشكلة تقنية', accuracy: 'خطأ في سؤال أو إجابة', general: 'ملاحظات عامة', description: 'ماذا حدث؟', contact: 'البريد الإلكتروني (اختياري)', privacy: 'أدرج فقط التفاصيل التي ترغب في مشاركتها. لا تُرفَق إجاباتك وبيانات اتصالك تلقائيًا.', send: 'أرسل البلاغ', close: 'أغلق', success: 'تم استلام البلاغ.', failed: 'تعذّر حفظ البلاغ. أعد المحاولة.', limited: 'أرسلت بلاغات كثيرة. حاول لاحقًا.' },
};

export default function PreviewFeedback({ attemptId, locale, section, question }: { attemptId: string; locale: Locale; section?: string; question?: number }) {
  const t = copy[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const inFlight = useRef(false);
  const [pending, setPending] = useState(false);
  const [outcome, setOutcome] = useState<'success' | 'failed' | 'limited'>();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    inFlight.current = true;
    setPending(true);
    setOutcome(undefined);
    try {
      const response = await fetch(`/api/attempts/${attemptId}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: data.get('category'),
          description: data.get('description'),
          contact: String(data.get('contact') ?? '').trim() || undefined,
          section, question,
        }),
      });
      if (response.status === 429) setOutcome('limited');
      else if (!response.ok || (await response.json()).stored !== true) setOutcome('failed');
      else { setOutcome('success'); form.reset(); }
    } catch {
      setOutcome('failed');
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  }

  return (
    <div dir={locale === 'ar' ? 'rtl' : 'ltr'} lang={locale}>
      <button className="min-h-11 px-3 text-sm font-semibold underline underline-offset-4" type="button" onClick={() => {
        setOutcome(undefined);
        dialog.current?.showModal();
      }}>{t.title}</button>
      <dialog ref={dialog} aria-label={t.title} className="fixed inset-0 m-auto max-h-[90dvh] w-[min(92vw,32rem)] overflow-y-auto rounded-xl bg-white p-5 text-[#22201e] shadow-lg backdrop:bg-black/40">
        <form className="grid gap-3" onSubmit={submit}>
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl font-semibold">{t.title}</h2>
            <button className="min-h-11 px-3 underline" type="button" onClick={() => dialog.current?.close()}>{t.close}</button>
          </div>
          <label className="grid gap-1 text-sm">{t.category}
            <select className="min-h-11 rounded border border-black/30 px-2" name="category">
              <option value="BUG">{t.bug}</option><option value="ACCURACY">{t.accuracy}</option><option value="GENERAL">{t.general}</option>
            </select>
          </label>
          <label className="grid gap-1 text-sm">{t.description}
            <textarea className="rounded border border-black/30 p-2" name="description" rows={3} minLength={5} maxLength={1000} required />
          </label>
          <label className="grid gap-1 text-sm">{t.contact}
            <input className="min-h-11 rounded border border-black/30 px-2" name="contact" type="email" maxLength={254} dir="ltr" />
          </label>
          <p className="text-sm text-gray-700">{t.privacy}</p>
          <button className="min-h-11 rounded-lg bg-[#c4162c] px-4 text-white disabled:opacity-65" type="submit" disabled={pending || outcome === 'success'}>{t.send}</button>
          {outcome && <p role={outcome === 'success' ? 'status' : 'alert'}>{t[outcome]}</p>}
        </form>
      </dialog>
    </div>
  );
}
