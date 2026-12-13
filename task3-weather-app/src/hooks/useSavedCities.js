import { useCallback, useEffect, useState } from 'react';
import { KEYS, loadCities, loadUnit, save } from '../services/storage.js';
import { addRecent, toggleFavourite } from '../utils/cities.js';

export function useSavedCities() {
  const [recent, setRecent] = useState(() => loadCities(KEYS.recent));
  const [favourites, setFavourites] = useState(() => loadCities(KEYS.favourites));
  const [unit, setUnit] = useState(loadUnit);

  useEffect(() => void save(KEYS.recent, recent), [recent]);
  useEffect(() => void save(KEYS.favourites, favourites), [favourites]);
  useEffect(() => void save(KEYS.unit, unit), [unit]);

  return {
    recent,
    favourites,
    unit,
    setUnit,
    remember: useCallback((city) => setRecent((list) => addRecent(list, city)), []),
    toggle: (city) => setFavourites((list) => toggleFavourite(list, city)),
  };
}
