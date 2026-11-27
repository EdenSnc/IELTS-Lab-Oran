'use client';
import Image from 'next/image';
import { useState } from 'react';
import { VENUE_MAP_EMBED_URL, VENUE_MAP_URL, VENUE_PLUS_CODE } from '@/lib/location';
import type { Locale } from '@/lib/seo';

const copy = {
  en: { show: 'Load interactive map', hide: 'Hide interactive map', directions: 'Open directions in Google Maps', title: 'Map of the IELTSLab class location' },
  fr: { show: 'Charger la carte interactive', hide: 'Masquer la carte interactive', directions: 'Ouvrir l’itinéraire dans Google Maps', title: 'Carte du lieu des cours IELTSLab' },
  ar: { show: 'حمّل الخريطة التفاعلية', hide: 'أخفِ الخريطة التفاعلية', directions: 'افتح الاتجاهات في خرائط Google', title: 'خريطة موقع دروس IELTSLab' },
};

export default function VenueMap({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [open, setOpen] = useState(false);
  return (
    <div className="venue-map">
      <div className="venue-controls">
        <button type="button" className="home-link" aria-controls="venue-map-frame" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? t.hide : t.show}
        </button>
        <a href={VENUE_MAP_URL} className="home-link" target="_blank" rel="noopener noreferrer">{t.directions}<bdi dir="ltr">{VENUE_PLUS_CODE}</bdi></a>
      </div>
      <div className="venue-map-frame" id="venue-map-frame">
        {open
          ? <iframe title={t.title} src={VENUE_MAP_EMBED_URL} referrerPolicy="no-referrer" />
          : <Image src="/map_placeholder.jpg" alt={t.title} width={800} height={600} sizes="(max-width: 760px) 92vw, 800px" />}
      </div>
    </div>
  );
}
