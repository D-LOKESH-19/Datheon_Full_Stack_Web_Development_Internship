import { useNow } from '../hooks/useNow.js';
import { formatCityTime } from '../utils/cityTime.js';
import { dayAdvice } from '../utils/conditions.js';
import { formatTemperature, formatWind } from '../utils/units.js';
import MetricCard from './MetricCard.jsx';
import WeatherIcon from './WeatherIcon.jsx';
import styles from './CurrentWeather.module.css';

export default function CurrentWeather({ report, unit, isFavourite, onToggleFavourite }) {
  const now = useNow();

  return (
    <section className={styles.wrapper} aria-label="Current weather">
      <div className={styles.card}>
        <h2 className={styles.city}>
          {report.city.name}, {report.city.country}
        </h2>
        <p className={styles.muted}>Local time {formatCityTime(now, report.offset)}</p>
        <div className={styles.reading}>
          <WeatherIcon
            conditionId={report.conditionId}
            isNight={report.isNight}
            label={report.description}
            size={72}
          />
          <p className={styles.temp}>{formatTemperature(report.temp, unit)}</p>
        </div>
        <p className={styles.condition}>{report.description}</p>
        <p className={styles.advice}>{dayAdvice(report)}</p>
        <button type="button" aria-pressed={isFavourite} onClick={onToggleFavourite}>
          {isFavourite ? '★ Favourite' : '☆ Add to favourites'}
        </button>
      </div>
      <dl className={styles.metrics}>
        <MetricCard label="Humidity" value={`${report.humidity}%`} />
        <MetricCard label="Wind" value={formatWind(report.windMs, unit)} />
        <MetricCard label="Pressure" value={`${report.pressure} hPa`} />
      </dl>
    </section>
  );
}
