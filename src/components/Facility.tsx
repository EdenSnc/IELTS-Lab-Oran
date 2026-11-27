import { getLocale } from 'next-intl/server';
import { landing, landingLocale } from '@/lib/landing-copy';
import { VENUE_NAME } from '@/lib/location';
import VenueMap from './VenueMap';

export default async function Facility() {
  const locale = landingLocale(await getLocale());
  const t = landing[locale];

  return (
    <section id="facility" className="home-section venue-section" aria-labelledby="venue-title">
      <div className="wrap venue-wrap">
        <h2 id="venue-title">{t.directions}</h2>
        <p className="venue-place"><bdi>{VENUE_NAME}</bdi><span aria-hidden="true"> · </span>{t.place}</p>
        <VenueMap locale={locale} />
      </div>
    </section>
  );
}
