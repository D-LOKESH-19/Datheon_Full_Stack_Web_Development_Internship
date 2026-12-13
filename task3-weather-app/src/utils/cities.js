export const MAX_RECENT = 5;

// Two decimals is about 1 km: enough to tell cities apart.
export const cityId = ({ lat, lon }) => `${lat.toFixed(2)},${lon.toFixed(2)}`;

export const hasCity = (list, city) => list.some((item) => cityId(item) === cityId(city));

const without = (list, city) => list.filter((item) => cityId(item) !== cityId(city));

export function addRecent(list, city) {
  return [city, ...without(list, city)].slice(0, MAX_RECENT);
}

export function toggleFavourite(list, city) {
  return hasCity(list, city) ? without(list, city) : [...list, city];
}

export function isCity(value) {
  return (
    Boolean(value) &&
    typeof value.name === 'string' &&
    typeof value.country === 'string' &&
    Number.isFinite(value.lat) &&
    Number.isFinite(value.lon)
  );
}
