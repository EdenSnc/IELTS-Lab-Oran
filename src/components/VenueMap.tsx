'use client';

import { useEffect, useRef, useState } from 'react';
import { VENUE_MAP_EMBED_URL, VENUE_MAP_URL } from '@/lib/location';
import type { Locale } from '@/lib/seo';

const copy = {
  en: {
    directions: 'Open in Google Maps',
    title: 'CCE School in Millennium Oran on Google Maps',
    loadMap: 'Load interactive map',
  },
  fr: {
    directions: 'Ouvrir dans Google Maps',
    title: 'CCE School à Millennium Oran sur Google Maps',
    loadMap: 'Charger la carte interactive',
  },
  ar: {
    directions: 'افتح خرائط Google',
    title: 'موقع CCE School في ميلينيوم وهران على خرائط Google',
    loadMap: 'تحميل الخريطة التفاعلية',
  },
};

export default function VenueMap({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || shouldMount || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldMount]);

  return (
    <div className="venue-map" ref={containerRef}>
      <div className="venue-map-frame">
        {shouldMount ? (
          <iframe
            title={t.title}
            src={VENUE_MAP_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-paper">
            <button
              type="button"
              onClick={() => setShouldMount(true)}
              className="site-btn-secondary"
            >
              {t.loadMap}
            </button>
          </div>
        )}
      </div>
      <a className="home-link venue-route" href={VENUE_MAP_URL} target="_blank" rel="noopener noreferrer">
        {t.directions}<span aria-hidden="true" className="home-arrow">↗</span>
      </a>
    </div>
  );
}
