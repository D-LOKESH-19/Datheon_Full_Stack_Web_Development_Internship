// OpenWeatherMap condition ids: 2xx storm, 3xx drizzle, 5xx rain, 6xx snow,
// 7xx mist and fog, 800 clear, 80x clouds.
export function conditionKind(id) {
  if (id >= 200 && id < 300) return 'storm';
  if (id >= 300 && id < 600) return 'rain';
  if (id >= 600 && id < 700) return 'snow';
  if (id >= 700 && id < 800) return 'fog';
  if (id === 800) return 'clear';
  return id <= 802 ? 'partly' : 'cloudy';
}

export function selectTheme(conditionId, isNight) {
  if (isNight) return 'night';
  const kind = conditionKind(conditionId);
  if (kind === 'storm' || kind === 'rain') return 'rain';
  return kind === 'clear' || conditionId === 801 ? 'sunny' : 'overcast';
}

// One line of advice; the first matching rule wins, most urgent first.
export function dayAdvice({ conditionId, temp, windMs }) {
  const kind = conditionKind(conditionId);
  if (kind === 'storm') return 'Thunderstorms about: stay indoors if you can.';
  if (kind === 'rain') return 'Carry an umbrella.';
  if (kind === 'snow') return 'Watch for slippery roads.';
  if (temp >= 32) return 'Stay hydrated.';
  if (temp <= 10) return 'Wear a warm layer.';
  if (windMs >= 10) return 'It is windy: secure loose things.';
  if (kind === 'fog') return 'Low visibility: take care on the road.';
  return 'Comfortable conditions to be outside.';
}
