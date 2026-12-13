import { cityId } from '../utils/cities.js';
import styles from './CityLists.module.css';

export default function CityLists({ favourites, recent, onSelect }) {
  const groups = [
    ['Favourites', favourites],
    ['Recent', recent],
  ].filter(([, cities]) => cities.length);

  return groups.map(([title, cities]) => (
    <section key={title} className={styles.group} aria-label={`${title} cities`}>
      <h2 className={styles.title}>{title}</h2>
      {cities.map((city) => (
        <button key={cityId(city)} type="button" onClick={() => onSelect(city)}>
          {city.name}, {city.country}
        </button>
      ))}
    </section>
  ));
}
