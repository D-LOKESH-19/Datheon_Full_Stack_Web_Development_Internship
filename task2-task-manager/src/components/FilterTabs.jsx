import { FILTERS } from '../utils/tasks.js';
import styles from './FilterTabs.module.css';

export default function FilterTabs({ value, onChange }) {
  return (
    <div className={styles.tabs} role="group" aria-label="Filter tasks">
      {FILTERS.map((filter) => (
        <button
          key={filter}
          type="button"
          className={styles.tab}
          aria-pressed={value === filter}
          onClick={() => onChange(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
