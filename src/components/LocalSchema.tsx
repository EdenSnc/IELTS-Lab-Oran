import { landing } from '@/lib/landing-copy';
import { VENUE_MAP_URL } from '@/lib/location';
import { SITE_NAME, SITE_URL, defaultOgImageUrl, localizedUrl, type Locale } from '@/lib/seo';

export default function LocalSchema({ locale = 'en' }: { locale?: Locale }) {
  const t = landing[locale];
  const organization = { '@id': `${SITE_URL}/#organization` };
  const instructor = { '@id': `${SITE_URL}/#instructor` };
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
        address: { '@type': 'PostalAddress', addressLocality: 'Bir El Djir', addressRegion: 'Oran', postalCode: '31130', addressCountry: 'DZ' },
        hasMap: VENUE_MAP_URL,
        areaServed: { '@type': 'City', name: 'Oran' },
        email: 'ieltslab.oran@gmail.com',
        telephone: '+213780343103',
        sameAs: ['https://www.facebook.com/profile.php?id=61591282143384', 'https://www.instagram.com/ieltslab.oran/', 'https://www.linkedin.com/company/ielts-lab-oran'],
      },
      { '@type': 'Person', ...instructor, name: 'Amine Senouci', jobTitle: t.role, image: `${SITE_URL}/amine.jpg` },
      { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: SITE_NAME, inLanguage: ['en', 'fr', 'ar'], publisher: organization },
      { '@type': 'Course', name: t.course, description: t.lead, inLanguage: locale, provider: organization, url: `${localizedUrl(locale)}#intake` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }} />;
}
