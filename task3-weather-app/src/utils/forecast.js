import { cityDateKey, cityHour } from './cityTime.js';

export const FORECAST_DAYS = 5;

// Turns 3-hour entries into one summary per day in the city's own time.
export function groupByDay(entries, offset) {
  const days = new Map();
  for (const entry of entries) {
    const key = cityDateKey(entry.dt, offset);
    days.set(key, [...(days.get(key) ?? []), entry]);
  }

  return [...days].map(([date, list]) => {
    const distanceFromNoon = (entry) => Math.abs(cityHour(entry.dt, offset) - 12);
    const midday = list.reduce((best, entry) =>
      distanceFromNoon(entry) < distanceFromNoon(best) ? entry : best,
    );
    return {
      date,
      min: Math.min(...list.map((entry) => entry.main.temp_min)),
      max: Math.max(...list.map((entry) => entry.main.temp_max)),
      conditionId: midday.weather[0].id,
      description: midday.weather[0].description,
    };
  });
}

// Prefers the five days after today. Close to midnight the free data only reaches
// four days ahead, so today is included then to keep five cards.
export function nextDays(entries, offset, nowSeconds) {
  const days = groupByDay(entries, offset);
  const today = cityDateKey(nowSeconds, offset);
  const future = days.filter((day) => day.date > today);
  return (future.length >= FORECAST_DAYS ? future : days).slice(0, FORECAST_DAYS);
}
