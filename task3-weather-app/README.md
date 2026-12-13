# Weather Forecast App

Search any city for its current weather and a 5-day forecast, using OpenWeatherMap.

## Features

- Current temperature, condition and icon, with humidity, wind and pressure
- 5-day forecast with daily high and low, grouped by the city's own date
- Loading spinner, and clear messages for unknown cities and failed requests
- Background changes for sunny, rain, overcast and night
- One line of advice for the day
- Recent searches (last 5) and favourite cities
- Celsius or Fahrenheit
- "Use my location", only when you click it

## Screenshots

| Desktop (night theme)                    | Mobile (360px)                         |
| ---------------------------------------- | -------------------------------------- |
| ![Desktop view](screenshots/desktop.png) | ![Mobile view](screenshots/mobile.png) |

## Setup

Needs Node.js 20.19+ or 22.12+ and a free
[OpenWeatherMap API key](https://openweathermap.org/api).

1. `npm install`
2. Copy `.env.example` to `.env` and set `VITE_OPENWEATHER_API_KEY`
3. `npm run dev`, then open http://localhost:5010/

A new key can take a couple of hours to start working. Vite puts `VITE_` values into
the built site, so the key is visible to visitors: use a free key with no card attached.

| Command         | What it does                                  |
| --------------- | --------------------------------------------- |
| `npm test`      | Run the tests once (no key or network needed) |
| `npm run lint`  | ESLint and Prettier check                     |
| `npm run build` | Production build into `dist/`                 |

## Structure

```
src/
  components/  what you see
  hooks/       state and side effects
  services/    API requests and localStorage
  utils/       pure functions (forecast grouping, units, themes, advice)
  styles/      design tokens and global CSS
```

## Known limitations

- A search uses the first city that matches the name.
- The free forecast may cover only part of the fifth day.
- Around midnight in the city, today is shown to keep five forecast cards.

## Live demo

Not deployed yet.
