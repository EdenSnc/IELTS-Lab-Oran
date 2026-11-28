import { landing } from '@/lib/landing-copy';
import { VENUE_MAP_URL, VENUE_NAME } from '@/lib/location';
import { getFoundingCohortStatus } from '@/lib/cohort';
import { COURSE_PRICE_DZD, SITE_NAME, SITE_URL, defaultOgImageUrl, localizedUrl, type Locale } from '@/lib/seo';

export default function LocalSchema({ locale = 'en' }: { locale?: Locale }) {
  const t = landing[locale];
  const organization = { '@id': `${SITE_URL}/#organization` };
  const instructor = { '@id': `${SITE_URL}/#instructor` };
  const venue = { '@id': `${SITE_URL}/#class-venue` };
  const { isFull } = getFoundingCohortStatus();
  const intakeUrl = `${localizedUrl(locale)}#intake`;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        ...organization,
        name: SITE_NAME,
        url: SITE_URL,
        image: defaultOgImageUrl(),
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo_rounded.png`, width: 512, height: 512 },
        description: t.lead,
        founder: instructor,
        location: venue,
        areaServed: { '@type': 'City', name: 'Oran' },
        email: 'ieltslab.oran@gmail.com',
        telephone: '+213780343103',
        sameAs: ['https://www.facebook.com/profile.php?id=61591282143384', 'https://www.instagram.com/ieltslab.oran/', 'https://www.linkedin.com/company/ielts-lab-oran'],
      },
      {
        '@type': 'Place',
        ...venue,
        name: VENUE_NAME,
        description: t.place,
        address: { '@type': 'PostalAddress', addressLocality: 'Oran', addressRegion: 'Oran', addressCountry: 'DZ' },
        hasMap: VENUE_MAP_URL,
      },
      { '@type': 'Person', ...instructor, name: 'Amine Senouci', jobTitle: t.role, image: `${SITE_URL}/amine.jpg` },
      { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: SITE_NAME, inLanguage: ['en', 'fr', 'ar'], publisher: organization },
      {
        '@type': 'Course',
        '@id': `${localizedUrl(locale)}#ielts-preparation-course`,
        name: t.course,
        description: t.lead,
        inLanguage: locale,
        provider: organization,
        url: intakeUrl,
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'onsite',
          location: venue,
          instructor,
          ...(isFull ? {} : { offers: { '@type': 'Offer', price: COURSE_PRICE_DZD, priceCurrency: 'DZD', url: intakeUrl } }),
        },
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }} />;
}
