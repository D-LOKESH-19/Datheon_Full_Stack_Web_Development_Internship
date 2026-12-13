import { useRef, useState } from 'react';

// Asks for the position only when `locate` is called from a button.
export function useGeolocation(onPlace, onError) {
  const [locating, setLocating] = useState(false);
  const request = useRef(0);

  // A newer search makes a pending location reply irrelevant.
  function cancel() {
    request.current += 1;
    setLocating(false);
  }

  function locate() {
    if (!navigator.geolocation) return onError('location-failed');
    const id = (request.current += 1);
    setLocating(true);
    const finish = (callback, value) => {
      if (id !== request.current) return;
      setLocating(false);
      callback(value);
    };
    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        // Rounded so a precise home position is neither sent nor stored.
        finish(onPlace, {
          lat: Number(coords.latitude.toFixed(2)),
          lon: Number(coords.longitude.toFixed(2)),
        }),
      (error) =>
        finish(onError, error.code === 1 ? 'location-denied' : 'location-failed'),
      { timeout: 10_000 },
    );
  }

  return { locating, locate, cancel };
}
