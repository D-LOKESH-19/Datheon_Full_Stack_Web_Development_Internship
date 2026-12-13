import { SORT_MODES } from '../utils/tasks.js';
import styles from './SearchBar.module.css';

export default function SearchBar({ query, onQueryChange, sort, onSortChange }) {
  return (
    <div className={styles.bar}>
      <label className={styles.search}>
        <span className="sr-only">Search tasks by title</span>
        <input
          type="search"
          value={query}
          placeholder="Search by title"
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </label>
      <label className={styles.sort}>
        Sort
        <select value={sort} onChange={(event) => onSortChange(event.target.value)}>
          {SORT_MODES.map((mode) => (
            <option key={mode.value} value={mode.value}>
              {mode.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
