'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import { readActiveUtms } from '@/lib/acquisition/utm-client';

const copy = {
  en: {
    eyebrow: 'The founding cohort is full.',
    headline: 'You missed it.\nDon\'t miss the next one.',
    sub: 'Seats go in hours. Get priority access before we open publicly.',
    form_label: 'Your WhatsApp number',
    form_placeholder: '+213 7XX XXX XXX',
    form_cta: 'Reserve my spot',
    disclaimer: 'No spam. No cold calls. Just a single message when the next cohort opens.',
    whatsapp_label: 'Prefer to reach out directly?',
    whatsapp_cta: 'Message on WhatsApp',
    whatsapp_msg: 'Hi Mr. Senouci, I want to join the waitlist for the next IELTS Lab Oran cohort. Please notify me when seats open.',
    phone_suffix: ' — My number: ',
    proof: [
      { n: '8', label: 'seats per cohort' },
      { n: '100%', label: 'computer-delivered' },
      { n: 'Band 8.0', label: 'certified instructor' },
    ],
    or: 'or',
  },
  fr: {
    eyebrow: 'La cohorte inaugurale est complète.',
    headline: 'Vous l\'avez raté.\nNe ratez pas la prochaine.',
    sub: 'Les places partent en quelques heures. Accès prioritaire avant l\'ouverture publique.',
    form_label: 'Votre numéro WhatsApp',
    form_placeholder: '+213 7XX XXX XXX',
    form_cta: 'Réserver ma place',
    disclaimer: 'Pas de spam. Pas d\'appels. Un seul message quand la prochaine cohorte ouvre.',
    whatsapp_label: 'Vous préférez contacter directement ?',
    whatsapp_cta: 'Message sur WhatsApp',
    whatsapp_msg: 'Bonjour Mr. Senouci, je souhaite rejoindre la liste d\'attente pour la prochaine cohorte d\'IELTS Lab Oran. Merci de me prévenir quand les places sont disponibles.',
    phone_suffix: ' — Mon numéro : ',
    proof: [
      { n: '8', label: 'places par cohorte' },
      { n: '100%', label: 'sur ordinateur' },
      { n: 'Band 8.0', label: 'formateur certifié' },
    ],
    or: 'ou',
  },
  ar: {
    eyebrow: 'المجموعة التأسيسية اكتملت.',
    headline: 'فاتتك.\nلا تفوّت الدفعة القادمة.',
    sub: 'المقاعد تُحجز في ساعات. احصل على الأولوية قبل الإعلان العام.',
    form_label: 'رقم واتساب',
    form_placeholder: '+213 7XX XXX XXX',
    form_cta: 'احجز مقعدي',
    disclaimer: 'لا رسائل مزعجة. لا اتصالات. فقط رسالة واحدة عند فتح الدفعة التالية.',
    whatsapp_label: 'تفضّل التواصل المباشر؟',
    whatsapp_cta: 'راسل على واتساب',
    whatsapp_msg: 'السلام عليكم سنوسي، أريد الانضمام إلى قائمة الانتظار للدفعة القادمة من IELTS Lab Oran. أرجو إخباري عند فتح المقاعد.',
    phone_suffix: ' — رقمي: ',
    proof: [
      { n: '8', label: 'مقاعد لكل دفعة' },
      { n: '100%', label: 'اختبار رقمي' },
      { n: 'Band 8.0', label: 'مدرب معتمد' },
    ],
    or: 'أو',
  },
};

interface WaitlistUIProps {
  locale: string;
}

export default function WaitlistUI({ locale }: WaitlistUIProps) {
  const c = copy[locale as keyof typeof copy] ?? copy.en;
  const isRtl = locale === 'ar';
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '213780343103';
  const [phone, setPhone] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = phone.trim();
    if (trimmed) {
      const utms = readActiveUtms();
      void fetch('/api/leads', {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: trimmed,
          utmSource: utms.utm_source,
          utmMedium: utms.utm_medium,
          utmCampaign: utms.utm_campaign,
          utmContent: utms.utm_content,
          formName: 'Cohort Waitlist',
          source: 'cohort_waitlist',
        }),
      }).catch(() => undefined);
    }
    const msg = encodeURIComponent(
      `${c.whatsapp_msg}${trimmed ? `${c.phone_suffix}${trimmed}` : ''}`,
    );
    window.open(`https://wa.me/${waNumber}?text=${msg}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className={`min-h-screen bg-white flex flex-col items-center justify-center px-5 pb-16 pt-28 sm:pt-36 ${isRtl ? 'font-cairo' : ''}`}
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        <div className="site-dark-card w-full max-w-xl p-7 sm:p-11 text-center">
          {/* Eyebrow */}
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#fde047]">
            <span className="h-2 w-2 rounded-full bg-crimson shrink-0" aria-hidden="true" />
            <span>{c.eyebrow}</span>
          </p>

          {/* Headline */}
          <h1 className="site-display mt-6 text-4xl sm:text-5xl text-white whitespace-pre-line">
            {c.headline}
          </h1>

          {/* Sub-headline */}
          <p className="mx-auto mt-4 max-w-md text-base sm:text-lg leading-relaxed text-[#dfdedf]">
            {c.sub}
          </p>

          {/* Proof Row */}
          <div className="mt-7 flex flex-wrap justify-center gap-2.5">
            {c.proof.map((p) => (
              <div
                key={p.label}
                className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-xs"
              >
                <mark className="site-marker">{p.n}</mark>
                <span className="text-[#dfdedf] font-medium">{p.label}</span>
              </div>
            ))}
          </div>

          {/* Form Card */}
          <div className="mt-8 rounded-2xl border border-rule bg-white p-5 text-start text-charcoal sm:p-6">
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <label htmlFor="wl-phone" className="block text-sm font-bold text-charcoal">
                {c.form_label}
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="wl-phone"
                  name="phone"
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={c.form_placeholder}
                  className="min-h-[46px] flex-1 min-w-0 rounded-xl border border-[#a9a4a0] bg-white px-4 text-base text-charcoal text-start outline-none transition focus:border-crimson focus:ring-2 focus:ring-crimson/20"
                />
                <button
                  type="submit"
                  className="site-btn-primary shrink-0 whitespace-nowrap"
                >
                  {c.form_cta}
                </button>
              </div>
            </form>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              {c.disclaimer}
            </p>
          </div>

          {/* Divider */}
          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/15" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#dfdedf]/70">{c.or}</span>
            <div className="h-px flex-1 bg-white/15" />
          </div>

          {/* Direct WhatsApp Link */}
          <p className="mb-3 text-sm text-[#dfdedf]">{c.whatsapp_label}</p>
          <a
            href={`https://wa.me/${waNumber}?text=${encodeURIComponent(c.whatsapp_msg)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="site-btn-light group"
          >
            <svg className="h-5 w-5 shrink-0 text-emerald-700" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.113.549 4.099 1.51 5.827L0 24l6.335-1.484A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.804 9.804 0 01-5.003-1.366l-.36-.214-3.76.882.924-3.658-.234-.376A9.818 9.818 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182c5.42 0 9.818 4.398 9.818 9.818 0 5.42-4.398 9.818-9.818 9.818z" />
            </svg>
            {c.whatsapp_cta}
            <span aria-hidden="true">{isRtl ? '←' : '→'}</span>
          </a>
        </div>

        <p className="mt-8 text-xs font-medium text-muted">
          © IELTS Lab Oran · Millennium, Oran, Algeria
        </p>
      </main>
    </>
  );
}
