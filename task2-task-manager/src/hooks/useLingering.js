import { useState } from 'react';

export const LINGER_MS = 400;

// Remembers just-completed tasks briefly, so their animation can be seen before
// filtering or sorting moves them. Only the display waits; saving does not.
export function useLingering() {
  const [ids, setIds] = useState([]);

  function linger(id) {
    setIds((list) => [...list, id]);
    setTimeout(() => setIds((list) => list.filter((other) => other !== id)), LINGER_MS);
  }

  return { ids, linger, clear: () => setIds([]) };
}
