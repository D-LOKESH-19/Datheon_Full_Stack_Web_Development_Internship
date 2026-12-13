import { useCallback, useEffect, useRef, useState } from 'react';
import { findCity, getWeather, WeatherError } from '../services/weatherApi.js';
import { buildReport } from '../utils/report.js';

const IDLE = { status: 'idle', report: null, error: '', canRetry: false };

export function useWeather(onSuccess) {
  const [state, setState] = useState(IDLE);
  const controller = useRef(null);
  const lastTarget = useRef(null);

  useEffect(() => () => controller.current?.abort(), []);

  // `target` is either a typed name or a place that already has coordinates.
  const load = useCallback(
    async (target) => {
      // Cancel the older request so a slow reply cannot replace a newer one.
      controller.current?.abort();
      const current = new AbortController();
      controller.current = current;
      lastTarget.current = target;
      setState({ ...IDLE, status: 'loading' });

      try {
        const place =
          typeof target === 'string' ? await findCity(target, current.signal) : target;
        const data = await getWeather(place, current.signal);
        if (current.signal.aborted) return;
        const report = buildReport(data, place, Date.now() / 1000);
        setState({ ...IDLE, status: 'success', report });
        onSuccess(report.city);
      } catch (error) {
        if (current.signal.aborted) return;
        const kind = error instanceof WeatherError ? error.kind : 'server';
        setState({ ...IDLE, status: 'error', error: kind, canRetry: true });
      }
    },
    [onSuccess],
  );

  const fail = useCallback((kind) => {
    controller.current?.abort();
    setState({ ...IDLE, status: 'error', error: kind });
  }, []);

  const retry = useCallback(() => load(lastTarget.current), [load]);
  return { ...state, load, fail, retry };
}
