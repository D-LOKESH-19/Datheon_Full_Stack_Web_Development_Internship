import { isCity } from '../utils/cities.js';

export const KEYS = {
  recent: 'weather-app:recent',
  favourites: 'weather-app:favourites',
  unit: 'weather-app:unit',
};

// Storage can be blocked, full or hand-edited. Saved cities are a convenience, so
// every failure falls back to a safe default.
function read(key) {
  try {
    return JSON.parse(window.localStorage.getItem(key));
  } catch {
    return null;
  }
}

export function save(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function loadCities(key) {
  const value = read(key);
  return Array.isArray(value) ? value.filter(isCity) : [];
}

export function loadUnit() {
  return read(KEYS.unit) === 'F' ? 'F' : 'C';
}
