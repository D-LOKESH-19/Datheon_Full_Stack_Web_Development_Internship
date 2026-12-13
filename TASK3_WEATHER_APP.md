# Task 3: Weather Forecast App

Folder: `task3-weather-app/`

## Required features
- Search any city
- Current temperature, condition and matching icon
- Humidity, wind speed, atmospheric pressure
- 5-day forecast cards, rendered with `Array.map()`
- Loading spinner
- Clear message for unknown city and network errors
- Background changes for sunny, rain, overcast and night
- Responsive on mobile

## Extra features (after required ones pass)
- **Day advice line**, rule based: "Carry an umbrella", "Stay hydrated"
- Recent searches (last 5) and favourite cities
- Celsius / Fahrenheit switch
- "Use my location", only on button click

## API
OpenWeatherMap free plan: current weather and 5 day / 3 hour forecast.
Check the current API docs before coding.
- Group 3-hour entries by the **city's** local date; show daily min and max
- Key in `.env` as `VITE_OPENWEATHER_API_KEY`; commit only `.env.example`
- A `VITE_` key is visible in the deployed site, so use a free key with no card attached

## UI and UX
Style reference: Apple Weather (layout ideas only, original design).
- Search bar at top
- Large temperature, city, condition, local time
- Three metric cards: humidity, wind, pressure
- Five forecast cards; horizontal scroll on small screens
- White cards over a soft gradient with readable text
- First visit shows a friendly prompt to search
- Retry button on errors

## Components
`SearchBar`, `CurrentWeather`, `MetricCard`, `ForecastList`, `ForecastCard`, `StatusMessage`, `UnitToggle`

## Edge cases
Empty input, unknown city, missing or invalid key, rate limit, offline,
a slow older request replacing a newer one, location denied.

## Tests
Forecast grouping, unit conversion, theme selection, advice rules,
success and error states with mocked `fetch`.

## Done when
Every item above works and the definition of done in `PRD.md` is met.
