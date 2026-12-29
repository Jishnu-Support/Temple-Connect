/**
 * Drop-in Deep-Link Helper for Astrojit-matrimony (frontend/src/components/PariharamSection.jsx)
 * Clicking any suggested Pariharam temple name in Astrojit.co.in opens that exact temple
 * in Temple Connect with NO login required and displays its Pujas, Homams, Danam & Timings.
 */

export const TEMPLE_CONNECT_BASE_URL =
  import.meta?.env?.VITE_TEMPLE_CONNECT_URL || 'https://templeconnect.astrojit.co.in/';

export const PLANET_TEMPLE_SLUGS = {
  sun: 'suryanar-koil',
  moon: 'thingalur-chandran',
  mars: 'vaitheeswaran-koil',
  mercury: 'thiruvenkadu-budhan',
  jupiter: 'alangudi-guru',
  venus: 'kanjanur-sukran',
  saturn: 'thirunallar-sani',
  rahu: 'thirunageswaram-rahu',
  ketu: 'keezhaperumpallam-ketu',
};

export const NAKSHATRA_SLUGS = [
  'ashwini','bharani','krittika','rohini','mrigashira','ardra','punarvasu','pushya','ashlesha',
  'magha','purva-phalguni','uttara-phalguni','hasta','chitra','swati','vishakha','anuradha','jyeshtha',
  'moola','purva-ashadha','uttara-ashadha','shravana','dhanishta','shatabhisha','purva-bhadrapada','uttara-bhadrapada','revati',
];

export function buildPlanetTempleUrl(planetKey, { dosha = '', lang = 'en', theme = 'dark' } = {}) {
  const slug = PLANET_TEMPLE_SLUGS[planetKey] || 'suryanar-koil';
  const qs = new URLSearchParams({ temple: slug, pariharam: planetKey, lang, theme, from: 'astrojit' });
  if (dosha) qs.set('dosha', dosha);
  return `${TEMPLE_CONNECT_BASE_URL}?${qs.toString()}`;
}

export function buildNakshatraTempleUrl(nakshatraIdx, { lang = 'en', theme = 'dark' } = {}) {
  const nk = NAKSHATRA_SLUGS[nakshatraIdx] || 'ashwini';
  const qs = new URLSearchParams({ temple: `nakshatra-${nk}`, nakshatra: nk, lang, theme, from: 'astrojit' });
  return `${TEMPLE_CONNECT_BASE_URL}?${qs.toString()}`;
}
