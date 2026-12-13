import { useState } from 'react';
import styles from './SearchBar.module.css';

export default function SearchBar({ onSearch, onEmpty, onLocate, locating }) {
  const [query, setQuery] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const name = query.trim();
    if (name) onSearch(name);
    else onEmpty();
  }

  return (
    <form className={styles.form} role="search" onSubmit={handleSubmit}>
      <label className={styles.field}>
        <span className="sr-only">City name</span>
        <input
          type="search"
          value={query}
          maxLength={80}
          placeholder="Search for a city"
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <button type="submit" className={styles.submit}>
        Search
      </button>
      <button type="button" onClick={onLocate} disabled={locating}>
        {locating ? 'Locating…' : 'Use my location'}
      </button>
    </form>
  );
}
