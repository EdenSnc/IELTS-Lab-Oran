import { VENUE_MAP_EMBED_URL, VENUE_MAP_URL, VENUE_PLUS_CODE } from '@/lib/location';
import type { Locale } from '@/lib/seo';

const copy = {
  en: { directions: 'Open in Google Maps', title: 'CCE School in Millennium Oran on Google Maps' },
  fr: { directions: 'Ouvrir dans Google Maps', title: 'CCE School à Millennium Oran sur Google Maps' },
  ar: { directions: 'افتح خرائط Google', title: 'موقع CCE School في ميلينيوم وهران على خرائط Google' },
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
