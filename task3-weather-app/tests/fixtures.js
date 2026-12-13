export const OFFSET = 19800; // India, +5:30

export const entry = (isoUtc, temp, id = 800) => ({
  dt: Date.parse(isoUtc) / 1000,
  main: { temp_min: temp - 1, temp_max: temp + 1 },
  weather: [{ id, description: `condition ${id}` }],
});

export const current = (name, temp = 25) => ({
  name,
  timezone: OFFSET,
  sys: { country: 'IN' },
  main: { temp, humidity: 60, pressure: 1012 },
  wind: { speed: 5 },
  weather: [{ id: 800, description: 'clear sky', icon: '01d' }],
});

// Forty 3-hour steps starting from the next full step, as the real API sends.
export function forecast() {
  const start = Math.ceil(Date.now() / 10_800_000) * 10_800;
  const list = Array.from({ length: 40 }, (_, i) =>
    entry(new Date((start + i * 10_800) * 1000).toISOString(), 24),
  );
  return { list };
}

const reply = (body, status = 200) =>
  Promise.resolve({ ok: status < 400, status, json: () => Promise.resolve(body) });

// Answers each endpoint the way OpenWeatherMap does.
export function fakeFetch({ status = 200 } = {}) {
  return (input) => {
    const url = new URL(input);
    if (status !== 200) return reply({}, status);
    if (url.pathname === '/geo/1.0/direct') {
      const name = url.searchParams.get('q');
      if (name === 'Nowhere') return reply([]);
      const lat = name.length;
      return reply([{ name, country: 'IN', lat, lon: lat }]);
    }
    if (url.pathname === '/data/2.5/weather') return reply(current('Home'));
    return reply(forecast());
  };
}
