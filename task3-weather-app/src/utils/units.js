// The API is always asked for metric values; other units are converted here so
// switching units needs no new request.
export function formatTemperature(celsius, unit) {
  const value = unit === 'F' ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(value)}°${unit}`;
}

export function formatWind(metresPerSecond, unit) {
  return unit === 'F'
    ? `${Math.round(metresPerSecond * 2.23694)} mph`
    : `${Math.round(metresPerSecond * 3.6)} km/h`;
}
