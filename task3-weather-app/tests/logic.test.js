import { describe, expect, it } from 'vitest';
import { addRecent, toggleFavourite } from '../src/utils/cities.js';
import { cityDateKey, formatCityTime } from '../src/utils/cityTime.js';
import { conditionKind, dayAdvice, selectTheme } from '../src/utils/conditions.js';
import { groupByDay, nextDays } from '../src/utils/forecast.js';
import { formatTemperature, formatWind } from '../src/utils/units.js';
import { entry, OFFSET } from './fixtures.js';

const seconds = (iso) => Date.parse(iso) / 1000;

describe('city time', () => {
  it('uses the city date, not the UTC date', () => {
    // 20:00 UTC is already the next day in India.
    expect(cityDateKey(seconds('2026-06-15T20:00:00Z'), OFFSET)).toBe('2026-06-16');
    expect(formatCityTime(seconds('2026-06-15T20:00:00Z'), OFFSET)).toContain('01:30');
  });
});

describe('forecast grouping', () => {
  it('groups by city date with daily min, max and the midday condition', () => {
    const days = groupByDay(
      [
        entry('2026-06-15T19:00:00Z', 20, 500), // 00:30 on the 16th
        entry('2026-06-16T06:00:00Z', 30, 801), // 11:30 on the 16th
        entry('2026-06-16T19:00:00Z', 22), // 00:30 on the 17th
      ],
      OFFSET,
    );
    expect(days).toHaveLength(2);
    expect(days[0]).toMatchObject({
      date: '2026-06-16',
      min: 19,
      max: 31,
      conditionId: 801,
    });
  });

  const dayEntries = (count) =>
    Array.from({ length: count }, (_, i) => entry(`2026-06-${15 + i}T06:00:00Z`, 25));
  const now = seconds('2026-06-15T03:00:00Z');

  it('returns the five days after today', () => {
    const days = nextDays(dayEntries(6), OFFSET, now);
    expect(days.map((day) => day.date.slice(-2))).toEqual(['16', '17', '18', '19', '20']);
  });

  it('includes today when only four later days exist', () => {
    const days = nextDays(dayEntries(5), OFFSET, now);
    expect(days.map((day) => day.date.slice(-2))).toEqual(['15', '16', '17', '18', '19']);
  });
});

describe('units', () => {
  it('converts temperature and wind', () => {
    expect(formatTemperature(0, 'F')).toBe('32°F');
    expect(formatTemperature(-40, 'F')).toBe('-40°F');
    expect(formatTemperature(24.6, 'C')).toBe('25°C');
    expect(formatWind(10, 'C')).toBe('36 km/h');
    expect(formatWind(10, 'F')).toBe('22 mph');
  });
});

describe('conditions', () => {
  it('maps condition ids to kinds', () => {
    const ids = [211, 301, 500, 601, 741, 800, 802, 804];
    expect(ids.map(conditionKind)).toEqual([
      'storm',
      'rain',
      'rain',
      'snow',
      'fog',
      'clear',
      'partly',
      'cloudy',
    ]);
  });

  it('selects the background theme', () => {
    expect(selectTheme(800, false)).toBe('sunny');
    expect(selectTheme(801, false)).toBe('sunny');
    expect(selectTheme(502, false)).toBe('rain');
    expect(selectTheme(211, false)).toBe('rain');
    expect(selectTheme(804, false)).toBe('overcast');
    expect(selectTheme(601, false)).toBe('overcast');
    expect(selectTheme(800, true)).toBe('night');
  });

  it.each([
    [{ conditionId: 500, temp: 35, windMs: 0 }, /umbrella/],
    [{ conditionId: 800, temp: 35, windMs: 0 }, /hydrated/],
    [{ conditionId: 800, temp: 5, windMs: 0 }, /warm layer/],
    [{ conditionId: 800, temp: 20, windMs: 12 }, /windy/],
    [{ conditionId: 800, temp: 20, windMs: 1 }, /Comfortable/],
  ])('gives advice for %o', (weather, expected) => {
    expect(dayAdvice(weather)).toMatch(expected);
  });
});

describe('saved cities', () => {
  const city = (n) => ({ name: `C${n}`, country: 'IN', lat: n, lon: n });

  it('keeps the five most recent without duplicates', () => {
    let list = [];
    for (let n = 1; n <= 6; n += 1) list = addRecent(list, city(n));
    list = addRecent(list, city(4));
    expect(list.map((item) => item.name)).toEqual(['C4', 'C6', 'C5', 'C3', 'C2']);
  });

  it('adds and removes a favourite', () => {
    const added = toggleFavourite([], city(1));
    expect(added).toHaveLength(1);
    expect(toggleFavourite(added, city(1))).toEqual([]);
  });
});
