import { nextDays } from './forecast.js';

// Picks out the fields the screen needs. Anything unexpected in the response
// throws here, which the caller reports as a server problem.
export function buildReport({ current, forecast }, place, nowSeconds) {
  const [condition] = current.weather;
  const offset = current.timezone;
  return {
    city: {
      name: place.name ?? current.name,
      country: place.country ?? current.sys.country,
      lat: place.lat,
      lon: place.lon,
    },
    offset,
    temp: current.main.temp,
    humidity: current.main.humidity,
    pressure: current.main.pressure,
    windMs: current.wind.speed,
    conditionId: condition.id,
    description: condition.description,
    // Icon codes end in "n" at night, which also covers polar day and night.
    isNight: condition.icon.endsWith('n'),
    days: nextDays(forecast.list, offset, nowSeconds),
  };
}
