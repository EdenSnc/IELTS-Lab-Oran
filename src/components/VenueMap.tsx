import { VENUE_MAP_EMBED_URL, VENUE_MAP_URL, VENUE_PLUS_CODE } from '@/lib/location';
import type { Locale } from '@/lib/seo';

const copy = {
  en: { directions: 'Get directions in Google Maps', title: 'Google Maps directions to IELTSLab in Bir El Djir' },
  fr: { directions: 'Itinéraire dans Google Maps', title: 'Itinéraire Google Maps vers IELTSLab à Bir El Djir' },
  ar: { directions: 'افتح الاتجاهات في خرائط Google', title: 'اتجاهات خرائط Google إلى IELTSLab في بئر الجير' },
};

export default function VenueMap({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <div className="venue-map">
      <div className="venue-map-frame">
        <iframe title={t.title} src={VENUE_MAP_EMBED_URL} loading="lazy" referrerPolicy="no-referrer" allowFullScreen />
      </div>
      <a className="home-link venue-route" href={VENUE_MAP_URL} target="_blank" rel="noopener noreferrer">
        {t.directions} <span aria-hidden="true">·</span> <bdi dir="ltr">{VENUE_PLUS_CODE}</bdi><span aria-hidden="true" className="home-arrow">↗</span>
      </a>
    </div>
  );
}
