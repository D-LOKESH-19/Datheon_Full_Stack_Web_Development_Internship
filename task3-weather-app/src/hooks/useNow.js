import { useEffect, useState } from 'react';

// Current time in seconds, refreshed so the city clock keeps moving.
export function useNow() {
  const [now, setNow] = useState(() => Date.now() / 1000);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now() / 1000), 15_000);
    return () => clearInterval(timer);
  }, []);

  return now;
}
