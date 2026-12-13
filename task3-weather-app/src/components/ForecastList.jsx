import ForecastCard from './ForecastCard.jsx';
import styles from './ForecastList.module.css';

export default function ForecastList({ days, unit }) {
  if (!days.length) {
    return <p className={styles.empty}>No forecast is available for this city.</p>;
  }

  return (
    <section aria-label="5-day forecast">
      {/* Focusable so keyboard users can scroll it on narrow screens. */}
      <ul className={styles.list} tabIndex={0}>
        {days.map((day) => (
          <ForecastCard key={day.date} day={day} unit={unit} />
        ))}
      </ul>
    </section>
  );
}
