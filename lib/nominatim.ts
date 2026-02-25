import { City } from './types';

function countryCodeToFlag(countryCode: string): string {
  return countryCode
    .toUpperCase()
    .split('')
    .map((char) => String.fromCodePoint(127397 + char.charCodeAt(0)))
    .join('');
}

const NOMINATIM_HEADERS = {
  'User-Agent': 'Wandr Travel App (contact@wandr.app)',
  'Accept-Language': 'en',
};

export async function searchCities(query: string): Promise<City[]> {
  if (query.length < 2) return [];

  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=6&addressdetails=1&featuretype=city`;

  try {
    const res = await fetch(url, { headers: NOMINATIM_HEADERS });
    if (!res.ok) return [];

    const data = await res.json();

    const seen = new Set<string>();
    const results: City[] = [];

    for (const item of data) {
      const name =
        item.address?.city ||
        item.address?.town ||
        item.address?.village ||
        item.address?.municipality ||
        item.display_name.split(',')[0].trim();

      if (seen.has(name)) continue;
      seen.add(name);

      results.push({
        name,
        country: item.address?.country || '',
        countryFlag: item.address?.country_code
          ? countryCodeToFlag(item.address.country_code)
          : '🌍',
        lat: parseFloat(item.lat),
        lon: parseFloat(item.lon),
      });

      if (results.length >= 5) break;
    }

    return results;
  } catch {
    return [];
  }
}

export async function reverseGeocode(lat: number, lon: number): Promise<City> {
  const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&addressdetails=1`;

  const res = await fetch(url, { headers: NOMINATIM_HEADERS });
  if (!res.ok) throw new Error('Reverse geocoding failed');

  const data = await res.json();

  const name =
    data.address?.city ||
    data.address?.town ||
    data.address?.village ||
    data.address?.county ||
    'Your Location';
  const countryCode = data.address?.country_code || 'un';

  return {
    name,
    country: data.address?.country || '',
    countryFlag: countryCodeToFlag(countryCode),
    lat,
    lon,
  };
}
