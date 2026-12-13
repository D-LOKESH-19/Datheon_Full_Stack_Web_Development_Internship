const API = 'https://api.openweathermap.org';
const TIMEOUT_MS = 10_000;

export class WeatherError extends Error {
  constructor(kind) {
    super(kind);
    this.name = 'WeatherError';
    this.kind = kind;
  }
}

const KIND_BY_STATUS = { 401: 'invalid-key', 404: 'not-found', 429: 'rate-limit' };

async function request(path, params, signal) {
  const key = import.meta.env.VITE_OPENWEATHER_API_KEY;
  if (!key) throw new WeatherError('missing-key');

  const url = `${API}${path}?${new URLSearchParams({ ...params, appid: key })}`;
  let response;
  try {
    response = await fetch(url, {
      signal: AbortSignal.any([signal, AbortSignal.timeout(TIMEOUT_MS)]),
    });
  } catch (error) {
    if (signal.aborted) throw error;
    throw new WeatherError(navigator.onLine ? 'network' : 'offline');
  }
  if (!response.ok) throw new WeatherError(KIND_BY_STATUS[response.status] ?? 'server');

  try {
    return await response.json();
  } catch {
    throw new WeatherError('server');
  }
}

// City-name queries on the weather endpoints are deprecated, so names are turned
// into coordinates first. An unknown city is an empty list, not an error status.
export async function findCity(query, signal) {
  const matches = await request('/geo/1.0/direct', { q: query, limit: 1 }, signal);
  if (!matches?.length) throw new WeatherError('not-found');
  const { name, country, lat, lon } = matches[0];
  return { name, country, lat, lon };
}

export async function getWeather({ lat, lon }, signal) {
  const params = { lat, lon, units: 'metric' };
  const [current, forecast] = await Promise.all([
    request('/data/2.5/weather', params, signal),
    request('/data/2.5/forecast', params, signal),
  ]);
  return { current, forecast };
}
