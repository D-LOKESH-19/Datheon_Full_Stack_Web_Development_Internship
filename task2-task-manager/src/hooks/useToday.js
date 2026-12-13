import { useEffect, useState } from 'react';
import { toDateKey } from '../utils/dates.js';

// Keeps "today" correct when the page stays open past midnight.
export function useToday() {
  const [today, setToday] = useState(() => toDateKey(new Date()));

  useEffect(() => {
    const timer = setInterval(() => setToday(toDateKey(new Date())), 60_000);
    return () => clearInterval(timer);
  }, []);

  return today;
}
