import { landing } from '@/lib/landing-copy';
import { VENUE_MAP_URL, VENUE_NAME } from '@/lib/location';
import { getFoundingCohortStatus } from '@/lib/cohort';
import { COURSE_PRICE_DZD, SITE_NAME, SITE_URL, defaultOgImageUrl, localizedUrl, type Locale } from '@/lib/seo';

export default function LocalSchema({ locale = 'en' }: { locale?: Locale }) {
  const t = landing[locale];
  const organization = { '@id': `${SITE_URL}/#organization` };
  const instructor = { '@id': `${SITE_URL}/#instructor` };
  const venue = { '@id': `${SITE_URL}/#class-venue` };
  const website = { '@id': `${SITE_URL}/#website` };
  const { isFull } = getFoundingCohortStatus();
  const pageUrl = localizedUrl(locale);
  const intakeUrl = `${pageUrl}#intake`;
  const mockUrl = localizedUrl(locale, 'mock-test');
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
        areaServed: [
          { '@type': 'City', name: 'Oran' },
          { '@type': 'Country', name: 'Algeria' },
        ],
        knowsAbout: [
          'IELTS',
          'IELTS Academic',
          'IELTS General Training',
          'Computer-delivered IELTS',
          'IELTS Writing',
          'IELTS Speaking',
          'IELTS Reading',
          'IELTS Listening',
        ],
        email: 'ieltslab.oran@gmail.com',
        telephone: '+213780343103',
        sameAs: [
          'https://www.facebook.com/profile.php?id=61591282143384',
          'https://www.instagram.com/ieltslab.oran/',
          'https://www.linkedin.com/company/ielts-lab-oran',
        ],
      },
      {
        '@type': 'Place',
        ...venue,
        name: VENUE_NAME,
        description: `Hosted classroom venue in ${t.place} (independent rented classroom space; not a partner of IELTS Lab Oran)`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Millennium, Bir El Djir',
          addressLocality: 'Oran',
          addressRegion: 'Oran',
          addressCountry: 'DZ',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 35.7273842,
          longitude: -0.56386,
        },
        hasMap: VENUE_MAP_URL,
      },
      {
        '@type': 'Person',
        ...instructor,
        name: 'Amine Senouci',
        alternateName: 'Mr. Senouci',
        url: localizedUrl(locale, 'about#instructor'),
        jobTitle: t.role,
        image: `${SITE_URL}/amine.jpg`,
        worksFor: organization,
        knowsAbout: ['IELTS Preparation', 'English Language Teaching (TEFL)', 'Computer-delivered IELTS'],
        sameAs: [
          'https://www.linkedin.com/company/ielts-lab-oran',
          'https://www.instagram.com/ieltslab.oran/',
        ],
      },
      {
        '@type': 'WebSite',
        ...website,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: ['en', 'fr', 'ar'],
        publisher: organization,
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: t.title,
        description: t.lead,
        inLanguage: locale,
        isPartOf: website,
        about: organization,
        primaryImageOfPage: defaultOgImageUrl(),
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['#hero h1', '#hero .home-lead', '#faq h2', '#faq button'],
        },
      },
      {
        '@type': 'Course',
        '@id': `${pageUrl}#ielts-preparation-course`,
        name: t.course,
        description: t.lead,
        inLanguage: locale,
        provider: organization,
        url: intakeUrl,
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'onsite',
          courseWorkload: 'P1M',
          location: venue,
          instructor,
          ...(isFull
            ? {}
            : {
                offers: {
                  '@type': 'Offer',
                  price: COURSE_PRICE_DZD,
                  priceCurrency: 'DZD',
                  availability: 'https://schema.org/LimitedAvailability',
                  url: intakeUrl,
                },
              }),
        },
      },
      {
        '@type': 'LearningResource',
        '@id': `${mockUrl}#academic-mock`,
        name: t.mockTitle,
        description: t.mockLead,
        url: mockUrl,
        inLanguage: locale,
        isAccessibleForFree: true,
        educationalUse: 'Practice',
        provider: organization,
        offers: {
          '@type': 'Offer',
          price: 0,
          priceCurrency: 'DZD',
          availability: 'https://schema.org/InStock',
          url: mockUrl,
        },
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }} />;
}
