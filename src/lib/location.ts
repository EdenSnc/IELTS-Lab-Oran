export const VENUE_PLUS_CODE = 'PCGP+XF';
export const VENUE_MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${VENUE_PLUS_CODE} Bir El Djir, Oran, Algeria`)}`;
// Centre of 8C7XPCGP+XF, recovered from the published locality code for Bir El Djir.
const venueLatitude = 35.7274375;
const venueLongitude = -0.5638125;
export const VENUE_MAP_EMBED_URL = `https://www.openstreetmap.org/export/embed.html?${new URLSearchParams({
  bbox: [venueLongitude - 0.009, venueLatitude - 0.005, venueLongitude + 0.009, venueLatitude + 0.005].join(','),
  layer: 'mapnik',
  marker: `${venueLatitude},${venueLongitude}`,
})}`;
