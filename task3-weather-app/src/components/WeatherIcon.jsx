import { conditionKind } from '../utils/conditions.js';

const CLOUD = 'M14 34h22a8 8 0 0 0 1-16 12 12 0 0 0-23-2 9 9 0 0 0 0 18z';
const SUN =
  'M24 14a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM24 3v6M24 39v6M3 24h6M39 24h6M9 9l4 4M35 35l4 4M39 9l-4 4M13 35l-4 4';
const MOON = 'M30 6a18 18 0 1 0 12 28A16 16 0 0 1 30 6z';

const SHAPES = {
  clear: [SUN],
  night: [MOON],
  partly: ['M17 6v4M6 17h4M9 9l3 3M13 22a8 8 0 0 1 13-9', CLOUD],
  cloudy: [CLOUD],
  rain: [CLOUD, 'M17 38l-2 6M25 38l-2 6M33 38l-2 6'],
  storm: [CLOUD, 'M26 36l-6 7h7l-4 5'],
  snow: [CLOUD, 'M16 41h.1M24 44h.1M32 41h.1'],
  fog: ['M8 18h32M6 26h36M10 34h28'],
};

export default function WeatherIcon({ conditionId, isNight, label, size = 48 }) {
  const kind = conditionKind(conditionId);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 50"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={label}
    >
      {SHAPES[isNight && kind === 'clear' ? 'night' : kind].map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}
