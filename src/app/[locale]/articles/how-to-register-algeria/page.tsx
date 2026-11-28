import Navbar from '@/components/Navbar';
import { Link } from '@/i18n/routing';
import { getLocale } from 'next-intl/server';
import { getHowToRegisterContent, ArticleLocale } from '@/lib/articleContent';
import ArticleTrust, { ArticleBreadcrumb } from '@/components/ArticleTrust';
import { articleDescription, articleSeoTitle, buildArticleMetadata } from '@/lib/seo';
import { OSR_PATH, osrCopy } from '@/lib/one-skill-retake';

export async function generateMetadata({ params }: { params: Promise<{ locale: ArticleLocale }> }) {
  const { locale } = await params;
  return buildArticleMetadata({
    locale,
    slug: 'how-to-register-algeria',
    title: articleSeoTitle(locale, 'how-to-register-algeria'),
    description: articleDescription(locale, 'how-to-register-algeria'),
    publishedTime: '2026-07-29',
    modifiedTime: '2026-11-28',
  });
}

export default async function ArticlePage() {
  const locale = (await getLocale()) as ArticleLocale;
  const c = getHowToRegisterContent(locale);
  const isRtl = locale === 'ar';
  const officialPaymentUrl = {
    en: 'https://www.britishcouncil.dz/en/exam/ielts/book-test',
    fr: 'https://www.britishcouncil.dz/fr/examen/ielts/reserver-examen',
    ar: 'https://www.britishcouncil.dz/exam/ielts/book-test',
  }[locale];
  const whereToPay = {
    en: {
      title: 'How to pay for IELTS by bank transfer in Algeria',
      body: 'You can transfer the IELTS exam fee in dinars from any Algerian bank account that supports local interbank transfers. Examples include BNA, BEA, CPA, BADR, BDL and CNEP-Banque. You can use your bank’s branch, website or app if transfers are enabled.',
      details: 'At the end of registration, keep your booking reference and check the official payment instructions. Your payment information is also in the British Council Test Taker Portal. For a transfer, the beneficiary is the British Council’s account at HSBC Algeria. Use the beneficiary name and bank details (RIB) from your booking. You do not need an HSBC account.',
      deadline: 'Pay within 72 hours (three days) of completing registration. The British Council may set a shorter deadline if you book during test week.',
      receipt: 'Email the payment receipt with the candidate’s full name, booking reference and payer’s name if someone else paid.',
      cash: 'For a cash deposit, the British Council lists HSBC Bab Ezzouar in Algiers. Call before travelling to confirm the branch and ID requirements, or ask about paying at the British Council office in Hydra. Cash payments carry a 1% stamp duty. Check the booking instructions for your test type.',
      confirm: 'Call British Council Algeria to confirm the beneficiary, bank details and deadline before sending the transfer.',
      portal: 'British Council Test Taker Portal',
      directory: 'British Council Algeria contacts',
      purl: 'https://www.britishcouncil.dz/en/exam/ielts/test-taker-portal',
      curl: 'https://www.britishcouncil.dz/fr/nous-contacter',
      official: 'British Council payment instructions',
      centreLink: 'Official IELTS test centre listing for Oran',
    },
    fr: {
      title: 'Comment payer l’IELTS par virement bancaire en Algérie ?',
      body: 'Faites un virement en dinars depuis n’importe quelle banque algérienne qui permet les virements interbancaires, comme la BNA (Banque Nationale d’Algérie), le CPA, la BEA, la BADR, la BDL ou la CNEP-Banque. Passez au guichet ou utilisez le service de virement de votre banque en ligne.',
      details: 'À la fin de l’inscription, gardez votre référence et consultez les instructions de paiement. Elles sont aussi accessibles dans le portail candidat. Vous virez les fonds au compte du British Council chez HSBC Algérie avec le RIB officiel de votre réservation. Votre compte bancaire habituel suffit.',
      deadline: 'Réglez les frais dans les 72 heures (3 jours) qui suivent la fin de l’inscription. Le délai peut être plus court si vous réservez pendant la semaine de l’examen.',
      receipt: 'Envoyez le récépissé de paiement par e-mail avec le nom complet du candidat, la référence de réservation et le nom du payeur s’il est différent.',
      cash: 'Pour le dépôt en espèces, le British Council indique l’agence HSBC de Bab Ezzouar, à Alger. Appelez avant de vous déplacer pour confirmer l’agence et la pièce d’identité demandée, ou vérifier si le bureau de Hydra accepte le règlement sur place. Le paiement en espèces entraîne un droit de timbre de 1 %. Vérifiez les modalités pour votre type de test.',
      confirm: 'Avant le virement, appelez le British Council Algérie pour confirmer le bénéficiaire, le RIB et la date limite.',
      portal: 'Portail candidat du British Council',
      directory: 'Coordonnées du British Council Algérie',
      purl: 'https://www.britishcouncil.dz/fr/examen/ielts/portail-candidats',
      curl: 'https://www.britishcouncil.dz/fr/nous-contacter',
      official: 'Modes de paiement sur le site du British Council',
      centreLink: 'Fiche officielle du centre de test IELTS à Oran',
    },
    ar: {
      title: 'كيف تدفع رسوم IELTS بالتحويل البنكي في الجزائر؟',
      body: 'تقدر تحوّل رسوم الاختبار بالدينار من أي حساب في بنك جزائري يتيح التحويلات بين البنوك، مثل BNA أو BEA أو CPA أو BADR أو BDL أو CNEP-Banque. تقدر تدير التحويل من الوكالة أو من موقع البنك أو تطبيقه إذا كانت الخدمة مفعّلة.',
      details: 'في آخر خطوات التسجيل، احتفظ بمرجع الحجز وراجع تعليمات الدفع الرسمية. تقدر تلقى معلومات الدفع كذلك في بوابة المترشح. التحويل يكون لحساب المجلس الثقافي البريطاني في HSBC الجزائر. استعمل اسم المستفيد ورقم الحساب البنكي (RIB) الموجودين في تعليمات الحجز. ما تحتاجش تفتح حساب في HSBC.',
      deadline: 'ادفع خلال 72 ساعة (3 أيام) بعد ما تكمّل التسجيل. ممكن يطلبوا الدفع قبل هذه المهلة إذا حجزت في أسبوع الاختبار.',
      receipt: 'أرسل إيصال الدفع بالبريد الإلكتروني مع اسم المترشح الكامل، مرجع الحجز، واسم الدافع إذا كان شخصًا آخر.',
      cash: 'للإيداع نقدًا، يذكر المجلس وكالة HSBC في باب الزوار بالجزائر العاصمة. اتصل قبل ما تتنقّل لتأكيد الوكالة ووثيقة الهوية المطلوبة، أو اسأل عن الدفع في مقر المجلس بحيدرة. الدفع النقدي عليه رسم طابع 1٪. تأكد من التعليمات لنوع اختبارك.',
      confirm: 'قبل التحويل، اتصل بالمجلس الثقافي البريطاني في الجزائر لتأكيد اسم المستفيد ورقم الحساب وآخر أجل للدفع.',
      portal: 'بوابة المترشح لدى المجلس الثقافي البريطاني',
      directory: 'أرقام الاتصال بالمجلس الثقافي البريطاني',
      purl: 'https://www.britishcouncil.dz/exam/ielts/test-taker-portal',
      curl: 'https://www.britishcouncil.dz/about/contact',
      official: 'تعليمات الدفع لدى المجلس الثقافي البريطاني',
      centreLink: 'صفحة مركز اختبار IELTS الرسمي في وهران',
    },
  }[locale];
  const paymentNote = {
    en: {
      title: 'Can someone else pay for the candidate?',
      body: 'Yes, the official payment-proof instructions allow the payer name to differ from the candidate name. The candidate must still register with their own details and bring the same original identity document used during registration. For cash or bank-deposit instructions, confirm the current route in the booking email or directly with British Council before travelling, because branch availability can change.',
    },
    fr: {
      title: 'Quelqu’un d’autre peut-il payer pour le candidat ?',
      body: 'Oui. Les instructions officielles relatives à la preuve de paiement prévoient que le nom du payeur puisse être différent de celui du candidat. Le candidat doit toutefois s’inscrire avec ses propres informations et présenter le même document d’identité original le jour du test. Pour un paiement en espèces ou un dépôt bancaire, confirmez le circuit actuel dans l’e-mail de réservation ou auprès du British Council avant de vous déplacer, car la disponibilité des agences peut changer.',
    },
    ar: {
      title: 'هل يمكن لشخص آخر الدفع نيابة عن المترشح؟',
      body: 'نعم. تسمح تعليمات إثبات الدفع الرسمية بأن يختلف اسم الدافع عن اسم المترشح. لكن يجب أن يسجل المترشح ببياناته الشخصية وأن يحضر يوم الاختبار نفس وثيقة الهوية الأصلية المستخدمة في التسجيل. بالنسبة للدفع النقدي أو الإيداع البنكي، تحقق من الطريقة الحالية في رسالة تأكيد الحجز أو مباشرة مع المجلس الثقافي البريطاني قبل التنقل، لأن توفر الفروع قد يتغير.',
    },
  }[locale];

  const keyFacts = {
    en: {
      heading: '2026 Quick Facts — IELTS Algeria',
      rows: [
        ['Academic & General Training fee', '40,000 DA'],
        ['One Skill Retake fee', '25,000 DA (within 60 days)'],
        ['Payment window after booking', 'Within 72 hours (may be shorter during test week)'],
        ['Test centres', 'Algiers & Oran (Imtiyaz El Djazair, Hai Ibn Sina)'],
        ['Required ID on test day', 'Same valid original ID used to register'],
      ],
    },
    fr: {
      heading: 'Repères rapides 2026 — IELTS Algérie',
      rows: [
        ['Tarif Academic & General Training', '40 000 DA'],
        ['Tarif One Skill Retake', '25 000 DA (sous 60 jours)'],
        ['Délai de paiement après réservation', 'Sous 72 heures (parfois moins pendant la semaine du test)'],
        ['Centres de passage', 'Alger et Oran (Imtiyaz El Djazair, Hai Ibn Sina)'],
        ['Pièce d’identité le jour J', 'Pièce d’identité originale utilisée lors de l’inscription'],
      ],
    },
    ar: {
      heading: 'أهم الأرقام والشروط (الجزائر 2026)',
      rows: [
        ['رسوم Academic و General Training', '40,000 دج'],
        ['رسوم إعادة مهارة واحدة (One Skill Retake)', '25,000 دج (خلال 60 يوماً)'],
        ['مهلة الدفع بعد الحجز الإلكتروني', 'خلال 72 ساعة (قد تقصر المهلة في أسبوع الاختبار)'],
        ['مدن ومراكز الاختبار', 'الجزائر العاصمة ووهران (مركز امتياز الجزائر، حي ابن سينا)'],
        ['وثيقة الهوية المطلوبة يوم الاختبار', 'نفس جواز السفر الساري المفعول المسجل به'],
      ],
    },
  }[locale];

  const faqs = {
    en: [
      {
        q: 'How much does the IELTS test cost in Algeria in 2026?',
        a: 'British Council Algeria lists 40,000 DA for standard IELTS Academic and General Training tests, and 25,000 DA for One Skill Retake within 60 days of your original computer-delivered test.',
      },
      {
        q: 'Where can I take IELTS in Oran?',
        a: 'Oran candidates sit the computer-delivered exam at British Council — Imtiyaz El Djazair (76 Bis Avenue Sidi Chahmi, Hai Ibn Sina), subject to the exact venue on your booking confirmation.',
      },
      {
        q: 'Can I pay the IELTS fee from my own Algerian bank?',
        a: 'Yes. Use a local bank that supports interbank transfers, such as BNA, BEA, CPA, BADR, BDL or CNEP-Banque. Transfer to the British Council’s HSBC Algeria account using the bank details in your official booking instructions. Payment is normally due within 72 hours.',
      },
      {
        q: 'I paid by bank transfer. How do I know my IELTS booking is confirmed?',
        a: 'Check your inbox and Test Taker Portal for the British Council’s booking confirmation. If you are still waiting, check that your bank processed the transfer and follow up with the British Council using your receipt and booking reference. Call if the deadline is close or before making a second payment.',
      },
      {
        q: 'Can I register with a national ID card instead of a passport?',
        a: 'The British Council booking page lists a valid passport or national ID card. Follow the requirements for your test type and bring the same original document you used to register.',
      },
    ],
    fr: [
      {
        q: 'Quel est le prix officiel de l’IELTS en Algérie en 2026 ?',
        a: 'Le tarif affiché par le British Council Algérie est de 40 000 DA pour Academic et General Training, et de 25 000 DA pour le One Skill Retake dans les 60 jours suivant l’examen sur ordinateur.',
      },
      {
        q: 'Où passer l’IELTS à Oran ?',
        a: 'À Oran, les sessions sur ordinateur se déroulent au centre partenaire Imtiyaz El Djazair (76 bis avenue Sidi Chahmi, Hai Ibn Sina). Vérifiez toujours l’adresse exacte sur votre convocation.',
      },
      {
        q: 'Puis-je payer l’IELTS par virement depuis ma banque algérienne ?',
        a: 'Oui. Vous pouvez utiliser une banque locale qui permet les virements interbancaires, par exemple la BNA, la BEA, le CPA, la BADR, la BDL ou la CNEP-Banque. Le bénéficiaire est le British Council chez HSBC Algérie. Utilisez le RIB des instructions de réservation et payez normalement sous 72 heures.',
      },
      {
        q: 'J’ai payé par virement. Comment savoir si ma réservation IELTS est confirmée ?',
        a: 'Vérifiez vos e-mails et le portail candidat pour retrouver la confirmation du British Council. Si vous l’attendez toujours, vérifiez que votre banque a exécuté le virement et relancez le British Council avec le récépissé et votre référence de réservation. Appelez si l’échéance approche ou avant de payer une seconde fois.',
      },
      {
        q: 'Passeport ou carte d’identité pour l’inscription IELTS ?',
        a: 'La page de réservation du British Council indique un passeport ou une carte d’identité nationale en cours de validité. Vérifiez les exigences propres à votre test et apportez l’original de la pièce utilisée pour vous inscrire.',
      },
    ],
    ar: [
      {
        q: 'كم يبلغ سعر اختبار IELTS في الجزائر سنة 2026؟',
        a: 'الرسوم المعلنة لدى المجلس الثقافي البريطاني هي 40,000 دج لاختبار IELTS Academic وGeneral Training، و25,000 دج لإعادة مهارة واحدة (One Skill Retake) خلال 60 يوماً من الاختبار على الكمبيوتر.',
      },
      {
        q: 'أين يُجرى اختبار IELTS في مدينة وهران؟',
        a: 'يُجرى الاختبار على الكمبيوتر في وهران بمركز امتياز الجزائر (76 مكرر شارع سيدي الشحمي، حي ابن سينا)، مع ضرورة التأكد من العنوان النهائي في رسالة تأكيد الحجز.',
      },
      {
        q: 'هل يمكن دفع رسوم IELTS من حسابي في بنك جزائري؟',
        a: 'نعم. تقدر تحوّل من بنك محلي يتيح التحويل بين البنوك، مثل BNA أو BEA أو CPA أو BADR أو BDL أو CNEP-Banque. المستفيد هو المجلس الثقافي البريطاني لدى HSBC الجزائر. استعمل رقم الحساب الموجود في تعليمات الحجز وادفع عادةً خلال 72 ساعة.',
      },
      {
        q: 'دفعت بالتحويل البنكي. كيف نعرف إذا تأكّد حجز IELTS؟',
        a: 'راجع بريدك وبوابة المترشح للبحث عن تأكيد الحجز من المجلس الثقافي البريطاني. إذا ما زلت تستنّى، تأكّد من بنكك أن التحويل تمّ وتواصل مع المجلس بالإيصال ومرجع الحجز. اتصل إذا قرّبت المهلة أو قبل ما تدفع من جديد.',
      },
      {
        q: 'هل يجب التسجيل بجواز السفر أم يكفي بطاقة التعريف الوطنية؟',
        a: 'تذكر صفحة الحجز الرسمية جواز سفر أو بطاقة تعريف وطنية سارية المفعول. تحقّق من شروط نوع اختبارك وأحضر الوثيقة الأصلية نفسها التي استعملتها في التسجيل.',
      },
    ],
  }[locale];

  return (
    <>
      <Navbar />
      <main id="main-content" className={`pt-32 pb-24 px-6 max-w-3xl mx-auto ${isRtl ? 'font-cairo' : ''}`} dir={isRtl ? 'rtl' : 'ltr'}>
        <article>
          <ArticleBreadcrumb locale={locale} title={c.title} />
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8 leading-tight">{c.title}</h1>
          <div className="bg-white border-s-4 border-crimson p-6 rounded-e-2xl shadow-sm mb-8">
              <p className="text-charcoal font-bold text-lg mb-2">{c.summaryTitle}</p>
              <p className="text-gray-600 m-0" dangerouslySetInnerHTML={{ __html: c.summaryText }} />
          </div>

          <section aria-labelledby="pay-ielts" className="mb-10 rounded-2xl border border-gray-200 bg-white p-6">
            <h2 id="pay-ielts" className="scroll-mt-24 text-2xl font-extrabold text-charcoal">{whereToPay.title}</h2>
            <p className="mt-3 leading-relaxed text-gray-700">{whereToPay.body}</p>
            <ol className="mt-4 list-decimal space-y-3 ps-5 leading-relaxed text-gray-700">
              <li>
                {whereToPay.details}
                <a href={whereToPay.purl} className="flex min-h-11 w-fit items-center font-semibold text-crimson underline underline-offset-4">{whereToPay.portal}</a>
              </li>
              <li>
                {whereToPay.confirm}{' '}
                <a href="tel:+213561738932" className="inline-block font-semibold text-crimson underline underline-offset-4"><bdi dir="ltr">0561 73 89 32</bdi></a>
              </li>
              <li><strong>{whereToPay.deadline}</strong></li>
              <li>
                {whereToPay.receipt}{' '}
                <a href="mailto:Algeria.Information@britishcouncil.org" className="break-all font-semibold text-crimson underline underline-offset-4">
                  <bdi dir="ltr">Algeria.Information@britishcouncil.org</bdi>
                </a>
              </li>
            </ol>
            <p className="mt-5 leading-relaxed text-gray-700">{whereToPay.cash}</p>
            <a href={officialPaymentUrl} className="inline-flex min-h-11 items-center font-semibold text-crimson underline underline-offset-4">{whereToPay.official}</a>
          </section>

          <section aria-labelledby="key-facts-heading" className="mb-10 rounded-2xl border border-gray-200 bg-[#faf9f6] p-6">
            <h2 id="key-facts-heading" className="text-xl font-extrabold text-charcoal mb-4">{keyFacts.heading}</h2>
            <dl className="divide-y divide-gray-200 text-sm">
              {keyFacts.rows.map(([label, value]) => (
                <div key={label} className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="font-semibold text-gray-600">{label}</dt>
                  <dd className="font-bold text-charcoal">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="prose prose-lg prose-gray max-w-none text-gray-700 leading-relaxed">
              <p>{c.intro}</p>
              
              <h2 className="text-3xl font-extrabold mt-16 mb-6 text-charcoal tracking-tight">{c.h2_1}</h2>
              
              {/* Visual Infographic: Timeline Flowchart */}
              <div className="my-10 not-prose relative">
                  {/* Connecting vertical line */}
                  <div className={`absolute top-0 bottom-0 w-0.5 bg-gray-200 ${isRtl ? 'right-6' : 'left-6'} transform ${isRtl ? 'translate-x-1/2' : '-translate-x-1/2'} z-0`}></div>
                  
                  <div className="space-y-8 relative z-10">
                    {c.steps.map((step, i) => (
                      <div key={i} className="flex gap-6 items-start group">
                          <div className="w-12 h-12 bg-charcoal text-white rounded-full flex items-center justify-center font-bold text-xl shrink-0 shadow-[0_0_0_4px_white] group-hover:bg-crimson group-hover:scale-110 transition-all z-10">
                            {i + 1}
                          </div>
                          <div className="bg-white border border-gray-100 p-5 rounded-2xl shadow-sm flex-1 group-hover:shadow-md transition-shadow">
                              <h3 className="font-bold text-charcoal text-xl mb-2">{step.title}</h3>
                              <p className="text-gray-600 leading-relaxed text-sm" dangerouslySetInnerHTML={{ __html: step.desc }} />
                          </div>
                      </div>
                    ))}
                  </div>
              </div>

              <aside className="not-prose my-10 rounded-2xl border border-amber-200 bg-amber-50 p-6">
                <h2 className="mb-2 text-xl font-extrabold text-charcoal">{paymentNote.title}</h2>
                <p className="m-0 text-sm leading-relaxed text-gray-700">{paymentNote.body}</p>
              </aside>

              <h2 className="text-3xl font-extrabold mt-16 mb-6 text-charcoal tracking-tight">{c.h2_2}</h2>
              <p dangerouslySetInnerHTML={{ __html: c.compIntro }} />
              <Link href={OSR_PATH} className="mt-3 inline-block font-semibold text-crimson underline">{osrCopy[locale].title}</Link>

              <ul className="list-disc ps-5 my-4 space-y-2">
                  {c.compBullets.map((b, i) => (
                    <li key={i} dangerouslySetInnerHTML={{ __html: b }} />
                  ))}
              </ul>

              <h2 className="text-3xl font-extrabold mt-16 mb-6 text-charcoal tracking-tight">
                {locale === 'fr' ? 'Questions fréquentes (IELTS Algérie 2026)' : locale === 'ar' ? 'الأسئلة الشائعة حول التسجيل في الجزائر' : 'Frequently Asked Questions (IELTS Algeria 2026)'}
              </h2>
              <div className="not-prose my-6 space-y-4">
                {faqs.map((item) => (
                  <section key={item.q} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <h3 className="text-base font-bold text-charcoal mb-2">{item.q}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed m-0">{item.a}</p>
                  </section>
                ))}
              </div>

              <div className="bg-white p-8 md:p-10 rounded-[2.5rem] mt-16 border border-gray-200 shadow-xl shadow-gray-200/50 flex flex-col md:flex-row items-center gap-8 justify-between relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-crimson/5 rounded-full blur-3xl -mr-10 -mt-10 transition-all duration-500 group-hover:bg-crimson/10 pointer-events-none"></div>
                  <div className="relative z-10 md:w-2/3">
                      <h3 className="text-2xl font-extrabold mb-3 text-charcoal">{c.ctaTitle}</h3>
                      <p className="text-gray-600 leading-relaxed m-0">{c.ctaDesc}</p>
                  </div>
                  <div className="relative z-10 md:w-1/3 w-full flex justify-end">
                      <Link href="/#intake" className="w-full md:w-auto text-center inline-flex justify-center items-center gap-2 bg-charcoal text-white px-8 py-4 rounded-full font-bold hover:bg-crimson transition-colors shadow-soft">
                          {c.ctaBtn} <span aria-hidden="true">{isRtl ? '←' : '→'}</span>
                      </Link>
                  </div>
              </div>
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                inLanguage: locale,
                mainEntity: faqs.map((item) => ({
                  '@type': 'Question',
                  name: item.q,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: item.a,
                  },
                })),
              }).replace(/</g, '\\u003c'),
            }}
          />
          <div className="mt-16">
            <ArticleTrust
              locale={locale}
              slug="how-to-register-algeria"
              title={c.title}
              description={articleDescription(locale, 'how-to-register-algeria')}
              publishedAt="2026-07-29"
              reviewedAt="2026-11-28"
              sources={[
                {
                  label: whereToPay.official,
                  href: officialPaymentUrl,
                },
                { label: whereToPay.directory, href: whereToPay.curl },
                { label: whereToPay.portal, href: whereToPay.purl },
                { label: locale === 'ar' ? 'بنك الجزائر — قائمة البنوك التجارية' : 'Banque d’Algérie — banques commerciales', href: 'https://www.bank-of-algeria.dz/banques-commerciales-2/' },
                {
                  label: whereToPay.centreLink,
                  href: 'https://ielts.org/test-centres/british-council-imtiyaz-el-djazair',
                },
                {
                  label: locale === 'fr'
                    ? 'IELTS.org : règles One Skill Retake'
                    : locale === 'ar'
                      ? 'IELTS.org: شروط إعادة مهارة واحدة One Skill Retake'
                      : 'IELTS.org: One Skill Retake rules',
                  href: 'https://ielts.org/take-a-test/booking-your-test/one-skill-retake',
                },
              ]}
            />
          </div>
        </article>
      </main>
      
    </>
  );
}
