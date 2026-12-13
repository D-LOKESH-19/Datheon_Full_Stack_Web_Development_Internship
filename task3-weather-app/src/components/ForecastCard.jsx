import { formatDayName } from '../utils/cityTime.js';
import { formatTemperature } from '../utils/units.js';
import WeatherIcon from './WeatherIcon.jsx';
import styles from './ForecastCard.module.css';

export default function ForecastCard({ day, unit }) {
  return (
    <li className={styles.card}>
      <span className={styles.day}>{formatDayName(day.date)}</span>
      <WeatherIcon conditionId={day.conditionId} label={day.description} size={40} />
      <span>
        <span className="sr-only">High </span>
        <strong>{formatTemperature(day.max, unit)}</strong>
      </span>
      <span className={styles.min}>
        <span className="sr-only">Low </span>
        {formatTemperature(day.min, unit)}
      </span>
    </li>
  );
}
