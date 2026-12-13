// Dates are stored as "YYYY-MM-DD" strings in the user's local time. toISOString()
// is avoided on purpose: it converts to UTC and can shift the date by one day.
export function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseDateKey(key) {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function isValidDateKey(key) {
  if (typeof key !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return false;
  // The round trip rejects impossible dates such as 2026-02-31.
  return toDateKey(parseDateKey(key)) === key;
}

export function formatDateKey(key, todayKey) {
  if (key === todayKey) return 'Today';
  const date = parseDateKey(key);
  const sameYear = key.slice(0, 4) === todayKey.slice(0, 4);
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    ...(sameYear ? {} : { year: 'numeric' }),
  });
}
