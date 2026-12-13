// The API gives UTC seconds plus the city's offset. Adding them and then reading
// the result *as UTC* yields the city's wall clock, whatever the viewer's zone is.
const shifted = (seconds, offset) => new Date((seconds + offset) * 1000);

export function cityDateKey(seconds, offset) {
  return shifted(seconds, offset).toISOString().slice(0, 10);
}

export function cityHour(seconds, offset) {
  return shifted(seconds, offset).getUTCHours();
}

export function formatCityTime(seconds, offset) {
  return shifted(seconds, offset).toLocaleString('en-GB', {
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  });
}

export function formatDayName(dateKey) {
  return new Date(`${dateKey}T00:00:00Z`).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
