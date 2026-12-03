import type { Locale } from './seo';
import { CANONICAL_ORIGIN } from './seo';
import { VENUE_MAP_URL } from './location';

export type FactCategory = 'identity' | 'classes' | 'mock' | 'algeria_exam' | 'visas';

export interface VerifiedFact {
  id: string;
  category: FactCategory;
  checkedAt: string;
  sourceLabel: Record<Locale, string>;
  sourceUrl: string;
  claim: Record<Locale, string>;
}

export const FACTS_REVIEWED_AT = '2026-12-02';

export const VERIFIED_FACTS: readonly VerifiedFact[] = [
  {
    id: 'entity-domain',
    category: 'identity',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'IELTS Lab Oran About', fr: 'À propos IELTS Lab Oran', ar: 'من نحن — IELTS Lab Oran' },
    sourceUrl: `${CANONICAL_ORIGIN}/en/about`,
    claim: {
      en: 'IELTS Lab Oran operates exclusively at https://www.ieltslab.org in Oran, Algeria.',
      fr: 'IELTS Lab Oran opère exclusivement sur https://www.ieltslab.org à Oran, Algérie.',
      ar: 'يعمل مركز IELTS Lab Oran حصرياً عبر النطاق https://www.ieltslab.org في وهران، الجزائر.',
    },
  },
  {
    id: 'entity-independence',
    category: 'identity',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'IELTS Lab Oran Terms', fr: 'Conditions IELTS Lab Oran', ar: 'شروط IELTS Lab Oran' },
    sourceUrl: `${CANONICAL_ORIGIN}/en/terms`,
    claim: {
      en: 'IELTS Lab Oran is an independent preparation provider unaffiliated with IELTS, the British Council, IDP, Cambridge University Press & Assessment, or similarly named websites on other domains.',
      fr: 'IELTS Lab Oran est un organisme indépendant non affilié à IELTS, au British Council, à IDP, à Cambridge University Press & Assessment ni aux sites portant un nom similaire sur d’autres extensions.',
      ar: 'مركز IELTS Lab Oran جهة تحضير مستقلة غير تابعة لاختبار IELTS أو المجلس الثقافي البريطاني أو IDP أو جامعة كامبريدج أو أي مواقع مشابهة على نطاقات أخرى.',
    },
  },
  {
    id: 'venue-not-partner',
    category: 'identity',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'IELTS Lab Oran About', fr: 'À propos IELTS Lab Oran', ar: 'من نحن — IELTS Lab Oran' },
    sourceUrl: `${CANONICAL_ORIGIN}/en/about`,
    claim: {
      en: 'In-person classes are currently hosted in rented classroom space at CCE School in Millennium, Bir El Djir, Oran; CCE School is strictly a temporary venue location, not a partner or co-operator.',
      fr: 'Les cours en présentiel ont actuellement lieu dans une salle louée à CCE School (Millennium, Bir El Djir, Oran) : CCE School est uniquement un lieu d’accueil temporaire, sans partenariat ni affiliation.',
      ar: 'تُقام الدروس الحضورية حالياً في قاعة مؤجرة بمدرسة CCE School في ميلينيوم، بئر الجير، وهران؛ وهي مجرد موقع مؤقت وليست شريكاً أو مشغّلاً لـ IELTS Lab Oran.',
    },
  },
  {
    id: 'founder-name-role',
    category: 'identity',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'Instructor Profile', fr: 'Profil du formateur', ar: 'بطاقة المدرب' },
    sourceUrl: `${CANONICAL_ORIGIN}/en/about#instructor`,
    claim: {
      en: 'IELTS Lab Oran was founded and is led by instructor Amine Senouci (Mr. Senouci).',
      fr: 'IELTS Lab Oran a été fondé et est dirigé par le formateur Amine Senouci (Mr. Senouci).',
      ar: 'أسّس مركز IELTS Lab Oran ويشرف على التدريب فيه الأستاذ أمين سنوسي (Mr. Senouci).',
    },
  },
  {
    id: 'founder-ielts-score',
    category: 'identity',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'Verified TRF on About Page', fr: 'Relevé TRF vérifié', ar: 'شهادة TRF الموثقة' },
    sourceUrl: `${CANONICAL_ORIGIN}/en/about#instructor`,
    claim: {
      en: 'Amine Senouci holds a verified official IELTS Overall Band 8.0, including a perfect 9.0 in Listening (December 2025).',
      fr: 'Amine Senouci détient un score officiel vérifié IELTS Band 8.0 global, dont 9.0/9.0 en Listening (décembre 2025).',
      ar: 'يحمل أمين سنوسي شهادة IELTS رسمية بدرجة 8.0 إجمالية مع علامة 9.0 كاملة في الاستماع (ديسمبر 2025).',
    },
  },
  {
    id: 'founder-qualifications',
    category: 'identity',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'Instructor Profile', fr: 'Profil du formateur', ar: 'بطاقة المدرب' },
    sourceUrl: `${CANONICAL_ORIGIN}/en/about#instructor`,
    claim: {
      en: 'Amine Senouci is a TEFL-certified English instructor with three years of teaching experience and a background in Applied AI & Software Engineering.',
      fr: 'Amine Senouci est instructeur d’anglais certifié TEFL avec trois ans d’expérience d’enseignement et une formation en IA appliquée et Génie Logiciel.',
      ar: 'أمين سنوسي مدرب إنجليزية معتمد بشهادة TEFL بخبرة تدريسية تمتد لثلاث سنوات وخلفية في الذكاء الاصطناعي التطبيقي وهندسة البرمجيات.',
    },
  },
  {
    id: 'contact-channels',
    category: 'identity',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'IELTS Lab Oran Homepage', fr: 'Page d’accueil IELTS Lab Oran', ar: 'الصفحة الرئيسية' },
    sourceUrl: `${CANONICAL_ORIGIN}/en#facility`,
    claim: {
      en: 'Official contact details are +213 780 34 31 03 (phone & WhatsApp) and ieltslab.oran@gmail.com, with inquiries answered on WhatsApp within 24 hours.',
      fr: 'Les coordonnées officielles sont le +213 780 34 31 03 (téléphone & WhatsApp) et ieltslab.oran@gmail.com, avec réponse sur WhatsApp sous 24 heures.',
      ar: 'بيانات الاتصال الرسمية هي +213 780 34 31 03 (هاتف وواتساب) وieltslab.oran@gmail.com مع الرد عبر واتساب خلال 24 ساعة.',
    },
  },
  {
    id: 'venue-coordinates',
    category: 'classes',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'Google Maps Pin', fr: 'Repère Google Maps', ar: 'الموقع على خرائط Google' },
    sourceUrl: VENUE_MAP_URL,
    claim: {
      en: 'The current hosted classroom location in Millennium, Bir El Djir, Oran is at coordinates 35.7273842, -0.56386 (Plus Code PCGP+XF2).',
      fr: 'Le lieu de cours temporaire à Millennium, Bir El Djir, Oran se situe aux coordonnées 35.7273842, -0.56386 (Plus Code PCGP+XF2).',
      ar: 'يقع مقر الدروس المؤقت في ميلينيوم، بئر الجير، وهران عند الإحداثيات 35.7273842، -0.56386 (الرمز PCGP+XF2).',
    },
  },
  {
    id: 'cohort-price',
    category: 'classes',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'First Cohort Notice', fr: 'Annonce du premier groupe', ar: 'إعلان المجموعة الأولى' },
    sourceUrl: `${CANONICAL_ORIGIN}/en/articles/first-ielts-preparation-cohort-oran`,
    claim: {
      en: 'The introductory tuition fee for the first in-person classroom cohort in Oran is 5,000 DA.',
      fr: 'Le tarif de lancement du premier groupe présentiel à Oran est de 5 000 DA.',
      ar: 'رسوم الإطلاق للمجموعة الحضورية الأولى في وهران هي 5,000 دج.',
    },
  },
  {
    id: 'cohort-capacity',
    category: 'classes',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'First Cohort Notice', fr: 'Annonce du premier groupe', ar: 'إعلان المجموعة الأولى' },
    sourceUrl: `${CANONICAL_ORIGIN}/en/articles/first-ielts-preparation-cohort-oran`,
    claim: {
      en: 'Each in-person group cohort is capped at strictly 8 seats to allow individual Writing and Speaking feedback.',
      fr: 'Chaque groupe présentiel est strictement limité à 8 places pour permettre un retour individuel en Writing et Speaking.',
      ar: 'العدد الأقصى في كل مجموعة حضورية هو 8 مقاعد فقط لضمان التصحيح الفردي للكتابة والمحادثة.',
    },
  },
  {
    id: 'cohort-duration',
    category: 'classes',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'IELTS Lab Oran Homepage', fr: 'Page d’accueil IELTS Lab Oran', ar: 'الصفحة الرئيسية' },
    sourceUrl: `${CANONICAL_ORIGIN}/en#intake`,
    claim: {
      en: 'The intensive in-person cohort runs for approximately one month and covers Listening, Reading, Writing, and Speaking for the computer-delivered test.',
      fr: 'La cohorte présentielle intensive dure environ un mois et couvre Listening, Reading, Writing et Speaking pour le format sur ordinateur.',
      ar: 'تمتد الدورة الحضورية المكثفة لحوالي شهر واحد وتغطي الاستماع والقراءة والكتابة والمحادثة للامتحان المحوسب.',
    },
  },
  {
    id: 'private-coaching',
    category: 'classes',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'Application Form', fr: 'Formulaire de candidature', ar: 'استمارة التقديم' },
    sourceUrl: `${CANONICAL_ORIGIN}/en#intake`,
    claim: {
      en: 'One-to-one private IELTS coaching is available alongside small-group cohorts via the same free online application form; schedule and pricing are confirmed individually.',
      fr: 'Un accompagnement individuel (one-to-one) est disponible en plus des petits groupes via le même formulaire gratuit ; horaires et tarif sont convenus individuellement.',
      ar: 'تتوفر دروس فردية خاصة إلى جانب المجموعات المصغرة عبر نفس استمارة التقديم المجانية مع تحديد التوقيت والسعر بشكل فردي.',
    },
  },
  {
    id: 'level-prerequisite',
    category: 'classes',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'Terms of Service', fr: 'Conditions d’utilisation', ar: 'شروط الاستخدام' },
    sourceUrl: `${CANONICAL_ORIGIN}/en/terms`,
    claim: {
      en: 'Intensive IELTS preparation cohorts are designed for non-beginners at CEFR B1/B2 or higher, and submitting an online application is free without automatic seat reservation.',
      fr: 'Les cohortes intensives visent les non-débutants (CECR B1/B2 minimum) et l’envoi d’une candidature en ligne est gratuit sans réservation automatique.',
      ar: 'الدورات المكثفة مخصصة لغير المبتدئين (مستوى B1/B2 فما فوق)، وإرسال طلب الالتحاق مجاني ولا يُعد حجزاً تلقائياً للمقعد.',
    },
  },
  {
    id: 'no-band-guarantee',
    category: 'classes',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'Terms of Service', fr: 'Conditions d’utilisation', ar: 'شروط الاستخدام' },
    sourceUrl: `${CANONICAL_ORIGIN}/en/terms`,
    claim: {
      en: 'IELTS Lab Oran calibrates feedback to official public band descriptors and never makes false band-score or visa guarantees.',
      fr: 'IELTS Lab Oran évalue selon les descripteurs publics officiels et ne fait aucune fausse promesse de score ou de visa garanti.',
      ar: 'يعتمد IELTS Lab Oran على معايير التصحيح الرسمية المنشورة ولا يقدم أي وعود وهمية بضمان درجة أو تأشيرة.',
    },
  },
  {
    id: 'free-academic-mock',
    category: 'mock',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'Free Academic Mock Page', fr: 'Page Test blanc gratuit', ar: 'صفحة الاختبار التجريبي' },
    sourceUrl: `${CANONICAL_ORIGIN}/en/mock-test`,
    claim: {
      en: 'IELTS Lab Oran offers a free computer-delivered IELTS Academic mock test covering timed Listening, Reading, and Writing with a free personal IELTSLab account.',
      fr: 'IELTS Lab Oran propose un test blanc IELTS Academic gratuit sur ordinateur couvrant Listening, Reading et Writing chronométrés avec un compte gratuit.',
      ar: 'يوفر IELTS Lab Oran اختبار IELTS Academic تجريبياً مجانياً على الكمبيوتر يشمل الاستماع والقراءة والكتابة بوقت محدد عبر حساب مجاني.',
    },
  },
  {
    id: 'mock-speaking-scope',
    category: 'mock',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'Free Academic Mock Page', fr: 'Page Test blanc gratuit', ar: 'صفحة الاختبار التجريبي' },
    sourceUrl: `${CANONICAL_ORIGIN}/en/mock-test`,
    claim: {
      en: 'The free public Academic mock simulates split-screen Reading, highlighting, audio Listening, and keyboard Writing; live Speaking is outside the free preview.',
      fr: 'Le test blanc public simule la lecture en écran partagé, le surlignage, l’écoute et la rédaction au clavier ; le Speaking en direct n’est pas inclus dans cet aperçu gratuit.',
      ar: 'يحاكي الاختبار التجريبي المجاني الشاشة المقسمة والتظليل والاستماع والكتابة على لوحة المفاتيح، بينما المحادثة المباشرة خارج هذه المعاينة المجانية.',
    },
  },
  {
    id: 'algeria-exam-fee',
    category: 'algeria_exam',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'British Council Algeria', fr: 'British Council Algérie', ar: 'المجلس الثقافي البريطاني الجزائر' },
    sourceUrl: 'https://www.britishcouncil.dz/en/exam/ielts/book-test',
    claim: {
      en: 'British Council Algeria lists 40,000 DA for standard IELTS Academic and IELTS General Training exams in 2026.',
      fr: 'Le British Council Algérie affiche 40 000 DA pour les examens IELTS Academic et General Training standards en 2026.',
      ar: 'تبلغ الرسوم المعلنة لدى المجلس الثقافي البريطاني في الجزائر 40,000 دج لاختباري IELTS Academic وGeneral Training سنة 2026.',
    },
  },
  {
    id: 'algeria-ukvi-fee',
    category: 'algeria_exam',
    checkedAt: '2026-12-03',
    sourceLabel: { en: 'British Council Algeria', fr: 'British Council Algérie', ar: 'المجلس الثقافي البريطاني الجزائر' },
    sourceUrl: 'https://www.britishcouncil.dz/en/exam/ielts/book-test',
    claim: {
      en: 'IELTS for UKVI (SELT) in Algeria is listed at 43,400 DA via British Council Algeria in 2026.',
      fr: 'L’IELTS for UKVI (SELT) en Algérie est affiché à 43 400 DA auprès du British Council Algérie en 2026.',
      ar: 'تبلغ رسوم اختبار IELTS for UKVI (SELT) في الجزائر 43,400 دج لدى المجلس الثقافي البريطاني سنة 2026.',
    },
  },
  {
    id: 'oran-prep-differentiation',
    category: 'classes',
    checkedAt: '2026-12-03',
    sourceLabel: { en: 'IELTS Lab Oran Comparison & FAQ', fr: 'FAQ & Comparatif IELTS Lab Oran', ar: 'الأسئلة الشائعة IELTS Lab Oran' },
    sourceUrl: `${CANONICAL_ORIGIN}/en#faq`,
    claim: {
      en: 'Unlike general language schools in Oran (typically 15,000–35,000 DA for paper-based classes), IELTS Lab Oran offers computer-based IELTS preparation capped at 8 seats (5,000 DA first cohort), private 1-to-1 coaching, line-by-line Writing & Speaking feedback from Band 8.0 founder Amine Senouci, and a free online Academic mock test.',
      fr: 'Contrairement aux écoles de langues généralistes d’Oran (souvent 15 000 à 35 000 DA sur papier), IELTS Lab Oran propose une préparation IELTS sur ordinateur limitée à 8 places (5 000 DA la première cohorte), des cours particuliers 1-to-1, une correction ligne par ligne en Writing et Speaking par Amine Senouci (IELTS Band 8.0) et un test blanc Academic gratuit en ligne.',
      ar: 'على عكس مدارس اللغات العامة في وهران (غالباً 15,000 إلى 35,000 دج على الورق)، يقدم IELTS Lab Oran تحضيراً متخصصاً لـ IELTS على الكمبيوتر بحد أقصى 8 مقاعد (5,000 دج للمجموعة الأولى) ودروساً فردية وتصحيحاً دقيقاً للكتابة والمحادثة مع أمين سنوسي (Band 8.0) واختباراً تجريبياً مجانياً عبر الإنترنت.',
    },
  },
  {
    id: 'algeria-computer-only',
    category: 'algeria_exam',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'Computer IELTS Guide', fr: 'Guide IELTS sur ordinateur', ar: 'دليل IELTS على الكمبيوتر' },
    sourceUrl: `${CANONICAL_ORIGIN}/en/articles/computer-vs-paper-ielts`,
    claim: {
      en: 'British Council Algeria delivers IELTS exclusively on computer from 30 April 2026, with results typically released in 1 to 2 days.',
      fr: 'Le British Council Algérie propose l’IELTS exclusivement sur ordinateur depuis le 30 avril 2026, avec des résultats habituellement publiés en 1 à 2 jours.',
      ar: 'يُقدّم المجلس الثقافي البريطاني اختبار IELTS في الجزائر حصرياً على الكمبيوتر منذ 30 أبريل 2026، وتصدر النتائج عادةً خلال يوم إلى يومين.',
    },
  },
  {
    id: 'algeria-osr-fee',
    category: 'algeria_exam',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'One Skill Retake Guide', fr: 'Guide One Skill Retake', ar: 'دليل إعادة مهارة واحدة' },
    sourceUrl: `${CANONICAL_ORIGIN}/en/articles/ielts-one-skill-retake-algeria`,
    claim: {
      en: 'IELTS One Skill Retake in Algeria is listed at 25,000 DA and must be booked and taken within 60 days of an eligible full computer-delivered test (max one retake per full test).',
      fr: 'L’IELTS One Skill Retake en Algérie est affiché à 25 000 DA et doit être réservé et passé sous 60 jours après un test complet sur ordinateur éligible (une seule reprise par test).',
      ar: 'تبلغ رسوم إعادة مهارة واحدة One Skill Retake في الجزائر 25,000 دج ويجب حجزها واجتيازها خلال 60 يوماً من الاختبار الكامل على الكمبيوتر (مرة واحدة فقط لكل اختبار).',
    },
  },
  {
    id: 'algeria-payment-deadline',
    category: 'algeria_exam',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'Registration & Payment Guide', fr: 'Guide Inscription & Paiement', ar: 'دليل التسجيل والدفع' },
    sourceUrl: `${CANONICAL_ORIGIN}/en/articles/how-to-register-algeria`,
    claim: {
      en: 'After online registration with British Council Algeria, exam fees are normally due within 72 hours (sometimes shorter during test week) with proof of payment emailed along with the booking reference.',
      fr: 'Après l’inscription en ligne auprès du British Council Algérie, le paiement est normalement exigé sous 72 heures (parfois moins en semaine de test) avec envoi du justificatif et de la référence.',
      ar: 'بعد التسجيل الإلكتروني لدى المجلس الثقافي البريطاني، يجب سداد الرسوم عادةً خلال 72 ساعة (وقد تقصر في أسبوع الاختبار) مع إرسال إيصال الدفع ومرجع الحجز.',
    },
  },
  {
    id: 'algeria-payment-routes',
    category: 'algeria_exam',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'Registration & Payment Guide', fr: 'Guide Inscription & Paiement', ar: 'دليل التسجيل والدفع' },
    sourceUrl: `${CANONICAL_ORIGIN}/en/articles/how-to-register-algeria`,
    claim: {
      en: 'Algerian candidates can pay by local interbank transfer (BNA, BEA, CPA, BADR, BDL, CNEP-Banque, etc.) to British Council’s HSBC Algeria account, or verify cash deposit options at HSBC Bab Ezzouar (1% stamp duty; HSBC Oran is closed) or direct cash fallback at British Council Hydra.',
      fr: 'En Algérie, le règlement peut se faire par virement interbancaire local (BNA, BEA, CPA, BADR, BDL, CNEP-Banque…) vers le compte HSBC Algérie du British Council, ou en vérifiant le dépôt en espèces à HSBC Bab Ezzouar (1 % de timbre ; l’agence HSBC d’Oran est fermée) ou au bureau de Hydra.',
      ar: 'يمكن الدفع بالتحويل البنكي من أي بنك جزائري (BNA، BEA، CPA، BADR، BDL، CNEP…) إلى حساب المجلس في HSBC الجزائر، أو التحقق من الإيداع النقدي في HSBC باب الزوار (رسم طابع 1%؛ فرع وهران مغلق) أو كحل بديل في مقر المجلس بحيدرة.',
    },
  },
  {
    id: 'algeria-oran-exam-centre',
    category: 'algeria_exam',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'Official IELTS Directory', fr: 'Annuaire officiel IELTS', ar: 'دليل IELTS الرسمي' },
    sourceUrl: 'https://ielts.org/test-centres/british-council-imtiyaz-el-djazair',
    claim: {
      en: 'The official British Council IELTS exam centre in Oran is Imtiyaz El Djazair (76 Bis Avenue Sidi Chahmi, Hai Ibn Sina), which is separate from IELTS Lab Oran’s preparation classroom.',
      fr: 'Le centre d’examen officiel du British Council à Oran est Imtiyaz El Djazair (76 bis avenue Sidi Chahmi, Hai Ibn Sina), distinct de la salle de préparation d’IELTS Lab Oran.',
      ar: 'مركز الامتحان الرسمي للمجلس الثقافي البريطاني في وهران هو امتياز الجزائر (76 مكرر شارع سيدي الشحمي، حي ابن سينا)، وهو منفصل تماماً عن قاعة التحضير التابعة لـ IELTS Lab Oran.',
    },
  },
  {
    id: 'canada-express-entry-test',
    category: 'visas',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'IRCC Express Entry', fr: 'IRCC Entrée express', ar: 'IRCC Express Entry' },
    sourceUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html',
    claim: {
      en: 'IRCC accepts IELTS General Training (not IELTS Academic and not TOEFL iBT) for Canada Express Entry, and explicitly rejects IELTS One Skill Retake for Express Entry.',
      fr: 'IRCC accepte IELTS General Training (jamais IELTS Academic ni TOEFL iBT) pour Entrée express Canada, et refuse explicitement l’IELTS One Skill Retake pour Entrée express.',
      ar: 'تقبل وزارة الهجرة الكندية IRCC اختبار IELTS General Training (وليس Academic أو TOEFL) لبرنامج Express Entry، وترفض صراحةً نتائج One Skill Retake.',
    },
  },
  {
    id: 'canada-clb9-scores',
    category: 'visas',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'Canada CLB Guide & Calculator', fr: 'Guide & Calculateur CLB', ar: 'دليل وحاسبة CLB' },
    sourceUrl: `${CANONICAL_ORIGIN}/en/articles/ielts-vs-toefl-canada`,
    claim: {
      en: 'Achieving CLB 9 on IELTS General Training requires Listening 8.0, Reading 7.0, Writing 7.0, and Speaking 7.0 in a single test sitting.',
      fr: 'Atteindre CLB 9 en IELTS General Training exige Listening 8.0, Reading 7.0, Writing 7.0 et Speaking 7.0 lors d’une même session.',
      ar: 'يتطلب تحقيق مستوى CLB 9 في IELTS General Training الحصول على 8.0 في الاستماع و7.0 في القراءة و7.0 في الكتابة و7.0 في المحادثة في جلسة واحدة.',
    },
  },
  {
    id: 'canada-bilingual-bonus',
    category: 'visas',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'IRCC CRS Criteria', fr: 'Critères CRS IRCC', ar: 'معايير CRS الكندية' },
    sourceUrl: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/check-score/crs-criteria.html',
    claim: {
      en: 'Combining NCLC 7+ in French (TCF Canada) with CLB 5+ in English (IELTS General Training) currently earns 50 additional CRS points for French-language proficiency plus up to 24 second-language CRS points.',
      fr: 'Combiner NCLC 7+ en français (TCF Canada) et CLB 5+ en anglais (IELTS General Training) rapporte actuellement 50 points CRS supplémentaires plus jusqu’à 24 points de seconde langue.',
      ar: 'الجمع بين NCLC 7+ في الفرنسية (TCF Canada) وCLB 5+ في الإنجليزية (IELTS General) يمنح حالياً 50 نقطة CRS إضافية بالإضافة إلى ما يصل إلى 24 نقطة للغة الثانية.',
    },
  },
  {
    id: 'tcf-canada-authority',
    category: 'visas',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'France Éducation international', fr: 'France Éducation international', ar: 'France Éducation international' },
    sourceUrl: 'https://www.france-education-international.fr/test/tcf-canada',
    claim: {
      en: 'TCF Canada is administered globally by France Éducation international with approved test centres in Algeria (including Oran and Algiers).',
      fr: 'Le TCF Canada est administré par France Éducation international avec des centres agréés en Algérie (notamment à Oran et Alger).',
      ar: 'تُشرف هيئة France Éducation international على اختبار TCF Canada عالمياً عبر مراكز معتمدة في الجزائر من بينها وهران والجزائر العاصمة.',
    },
  },
  {
    id: 'uk-ukvi-rule',
    category: 'visas',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'UK & France Visa Guide', fr: 'Guide Visas UK & France', ar: 'دليل تأشيرات بريطانيا وفرنسا' },
    sourceUrl: `${CANONICAL_ORIGIN}/en/articles/tlscontact-capago`,
    claim: {
      en: 'UK Student visa applicants from Algeria must confirm via their university CAS whether they need IELTS for UKVI (SELT) or standard IELTS Academic before booking.',
      fr: 'Les candidats algériens au Student visa britannique doivent vérifier sur leur lettre CAS s’ils ont besoin d’IELTS for UKVI (SELT) ou d’IELTS Academic standard avant de réserver.',
      ar: 'يجب على طلبة الجزائر المتقدمين لتأشيرة الدراسة في بريطانيا التحقق من خطاب CAS لمعرفة هل يشترط IELTS for UKVI (SELT) أم IELTS Academic العادي قبل الحجز.',
    },
  },
  {
    id: 'italy-visa-rule',
    category: 'visas',
    checkedAt: '2026-12-02',
    sourceLabel: { en: 'Italy Study Visa Guide', fr: 'Guide Visa études Italie', ar: 'دليل تأشيرة الدراسة لإيطاليا' },
    sourceUrl: `${CANONICAL_ORIGIN}/en/articles/italy-student-visa-english-tests-algeria`,
    claim: {
      en: 'For Italy student visas from Algeria, university admission and Italian Embassy consular visa B2 language rules are separate; official IELTS Academic avoids the rejection risk associated with app-only tests.',
      fr: 'Pour le visa d’études en Italie depuis l’Algérie, l’admission universitaire et les exigences B2 de l’Ambassade sont distinctes ; l’IELTS Academic officiel évite les risques de refus liés aux tests non reconnus.',
      ar: 'في تأشيرة الدراسة لإيطاليا من الجزائر تختلف شروط قبول الجامعة عن شروط السفارة الإيطالية (مستوى B2)، وتساعد شهادة IELTS Academic الرسمية في تفادي مخاطر رفض الاختبارات غير المعتمدة قنصلياً.',
    },
  },
];
