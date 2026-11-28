import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import { Link } from '@/i18n/routing';
import { getLocale } from 'next-intl/server';
import { CANONICAL_ORIGIN, Locale } from '@/lib/seo';

const COPY: Record<
  Locale,
  {
    metaTitle: string;
    metaDesc: string;
    badge: string;
    title: string;
    date: string;
    description: string;
    whatToDo: string;
    bullets: Array<[string, string]>;
    ctaTitle: string;
    ctaDesc: string;
    mockBtn: string;
    sampleBtn: string;
    cohortLink: string;
  }
> = {
  en: {
    metaTitle: 'Free IELTS Academic Mock and Reading Practice | IELTS Lab',
    metaDesc:
      'Explore the free computer-delivered IELTS Academic mock and the short Reading sample from IELTS Lab Oran. The full mock requires an IELTSLab account.',
    badge: 'Free practice',
    title: 'IELTS practice on computer',
    date: 'Updated 28 November 2026',
    description:
      'Choose a short Reading exercise or the free full Academic mock with an IELTSLab account.',
    whatToDo: 'Practice options',
    bullets: [
      ['Free 5-Question Reading Sample', 'Launch a 10-minute computer Academic Reading sample immediately in your browser—no account or card required.'],
      ['Free full Academic mock', 'Practise timed Listening, Reading and Writing with an IELTSLab account.'],
      ['In-Person 8-Seat Oran Cohort', 'Pair digital practice with direct Writing and Speaking feedback in Millennium, Oran.'],
    ],
    ctaTitle: 'Start Computer-Delivered IELTS Practice',
    ctaDesc: 'Choose between the full Academic Mock Test page or launch the free Reading sample right away.',
    mockBtn: 'Free full Academic mock',
    sampleBtn: 'Try Free Reading Sample',
    cohortLink: 'Or apply for the in-person Oran cohort →',
  },
  fr: {
    metaTitle: 'Test blanc IELTS Academic gratuit | IELTS Lab Oran',
    metaDesc:
      'Découvrez le test blanc IELTS Academic gratuit sur ordinateur et l’exercice court de Reading. Un compte IELTSLab est nécessaire pour le test complet.',
    badge: 'Entraînement gratuit',
    title: 'S’entraîner à l’IELTS sur ordinateur',
    date: 'Mis à jour le 28 novembre 2026',
    description:
      'Choisissez un exercice court de Reading ou passez le test blanc Academic gratuit avec un compte IELTSLab.',
    whatToDo: 'Les options d’entraînement',
    bullets: [
      ['Échantillon Reading gratuit (5 questions)', 'Testez en 10 minutes l’écran partagé, le surlignage et le chronomètre directement dans votre navigateur sans compte.'],
      ['Test blanc Academic complet gratuit', 'Travaillez Listening, Reading et Writing en temps limité avec un compte IELTSLab.'],
      ['Cohorte présentielle de 8 places à Oran', 'Complétez votre pratique numérique par un suivi individuel à Millennium, Oran.'],
    ],
    ctaTitle: 'Commencer votre entraînement sur ordinateur',
    ctaDesc: 'Découvrez les détails du test blanc complet ou lancez immédiatement l’extrait gratuit.',
    mockBtn: 'Test blanc Academic complet gratuit',
    sampleBtn: 'Lancer l’échantillon gratuit',
    cohortLink: 'Ou candidater au groupe présentiel à Oran →',
  },
  ar: {
    metaTitle: 'اختبار IELTS Academic تجريبي مجاني | IELTS Lab Oran',
    metaDesc:
      'جرّب اختبار IELTS Academic التجريبي المجاني على الكمبيوتر أو تمرين القراءة القصير من IELTS Lab Oran. يلزمك حساب IELTSLab لاجتياز الاختبار الكامل.',
    badge: 'تدريب مجاني',
    title: 'التدريب على IELTS على الكمبيوتر',
    date: 'تحديث 28 نوفمبر 2026',
    description:
      'اختَر تمرين قراءة قصير أو الاختبار التجريبي الكامل المجاني بحساب IELTSLab.',
    whatToDo: 'خيارات التدريب',
    bullets: [
      ['عينة قراءة مجانية (5 أسئلة)', 'جرّب الشاشة المقسمة وأدوات التظليل والمؤقت لمدة 10 دقائق مباشرة دون الحاجة لإنشاء حساب.'],
      ['اختبار Academic تجريبي كامل ومجاني', 'تدرّب على الاستماع والقراءة والكتابة بوقت محدّد بحساب IELTSLab.'],
      ['دورة حضورية مصغرة في وهران (8 مقاعد)', 'اجمع بين التدريب الرقمي والمتابعة الفردية للكتابة والمحادثة في ميلينيوم، وهران.'],
    ],
    ctaTitle: 'ابدأ التدريب على الكمبيوتر الآن',
    ctaDesc: 'استعرض تفاصيل الاختبار التجريبي الكامل أو افتح عينة القراءة المجانية مباشرة.',
    mockBtn: 'اختبار Academic تجريبي كامل ومجاني',
    sampleBtn: 'جرّب عينة القراءة المجانية',
    cohortLink: 'أو قدّم للدورة الحضورية في وهران ←',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale: Locale = locale === 'fr' || locale === 'ar' ? locale : 'en';
  const c = COPY[safeLocale];
  return {
    metadataBase: new URL(CANONICAL_ORIGIN),
    title: c.metaTitle,
    description: c.metaDesc,
    alternates: { canonical: null, languages: {} },
    openGraph: null,
    twitter: null,
    robots: { index: false, follow: true },
  };
}

export default async function PlatformStatusPage() {
  const rawLocale = await getLocale();
  const safeLocale: Locale = rawLocale === 'fr' || rawLocale === 'ar' ? rawLocale : 'en';
  const isRtl = safeLocale === 'ar';
  const t = COPY[safeLocale];

  return (
    <>
      <Navbar />
      <main id="main-content" className={`pt-32 pb-24 px-6 max-w-3xl mx-auto ${isRtl ? 'font-cairo' : ''}`} dir={isRtl ? 'rtl' : 'ltr'}>
        <article>
          <div className="mb-6 inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            {t.badge}
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 leading-tight text-charcoal">{t.title}</h1>

          <div className="flex items-center gap-2 text-gray-600 mb-10 font-medium text-sm">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {t.date}
          </div>

          <div className="prose prose-lg prose-gray max-w-none text-gray-700 leading-relaxed">
            <p className="lead text-xl text-gray-700 mb-8 font-medium">{t.description}</p>

            <h2 className="text-2xl font-extrabold mt-12 mb-6 text-charcoal tracking-tight">{t.whatToDo}</h2>

            <div className="grid gap-4 my-8 not-prose">
              {t.bullets.map(([title, text], i) => (
                <div key={title} className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-800 font-bold text-sm shrink-0">
                      {i + 1}
                    </div>
                    <h3 className="font-bold text-charcoal text-lg">{title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm ms-11">{text}</p>
                </div>
              ))}
            </div>

            <div className="not-prose mt-12 bg-white border border-gray-200 rounded-3xl p-8 text-center shadow-sm">
              <h2 className="text-2xl font-bold text-charcoal mb-3">{t.ctaTitle}</h2>
              <p className="text-gray-600 text-sm mb-6">{t.ctaDesc}</p>
              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <Link
                  href="/mock-test"
                  className="inline-flex items-center justify-center bg-[#c4162c] text-white px-7 py-3.5 rounded-full font-bold text-sm hover:bg-red-800 transition-all shadow-glow"
                >
                  {t.mockBtn}
                </Link>
                <a
                  href={`/sample?locale=${safeLocale}`}
                  className="inline-flex items-center justify-center border border-gray-300 bg-white text-charcoal px-7 py-3.5 rounded-full font-bold text-sm hover:border-charcoal transition-all"
                >
                  {t.sampleBtn}
                </a>
              </div>
              <Link href="/#intake" className="mt-5 inline-block text-xs font-bold text-[#b81428] underline underline-offset-4">
                {t.cohortLink}
              </Link>
            </div>
          </div>
        </article>
      </main>
    </>
  );
}
