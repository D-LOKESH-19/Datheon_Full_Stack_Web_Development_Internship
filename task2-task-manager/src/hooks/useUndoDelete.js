import { useCallback, useEffect, useState } from 'react';

export const UNDO_MS = 5000;

// Remembers the most recently deleted task for a short time.
export function useUndoDelete() {
  const [deleted, setDeleted] = useState(null);

  useEffect(() => {
    if (!deleted) return undefined;
    const timer = setTimeout(() => setDeleted(null), UNDO_MS);
    return () => clearTimeout(timer);
  }, [deleted]);

  const clear = useCallback(() => setDeleted(null), []);
  return { deleted, remember: setDeleted, clear };
}
