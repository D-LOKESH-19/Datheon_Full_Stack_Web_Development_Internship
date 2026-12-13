import { sanitizeTask } from '../utils/validation.js';

export const STORAGE_KEY = 'task-manager:tasks';
export const BACKUP_KEY = 'task-manager:tasks-backup';

export const STORAGE_MESSAGES = {
  blocked:
    'Your browser is blocking storage. Tasks will be lost when you close this page.',
  corrupted: 'Some saved data was unreadable. A backup copy was kept in your browser.',
  full: 'Could not save: browser storage is full or blocked.',
};

// Every access is wrapped because reading window.localStorage can itself throw
// when the user has blocked site data.
function read(key) {
  return window.localStorage.getItem(key);
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function loadFromLocalStorage() {
  let raw;
  try {
    raw = read(STORAGE_KEY);
  } catch {
    return { tasks: [], problem: 'blocked' };
  }
  if (raw === null) return { tasks: [], problem: null };

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    parsed = null;
  }

  const records = Array.isArray(parsed) ? parsed : [];
  const tasks = records.map(sanitizeTask).filter(Boolean);
  const damaged = !Array.isArray(parsed) || tasks.length !== records.length;

  // Keep the original text so the next save does not destroy it for good.
  if (damaged) write(BACKUP_KEY, raw);
  return { tasks, problem: damaged ? 'corrupted' : null };
}

export function saveToLocalStorage(tasks) {
  return write(STORAGE_KEY, JSON.stringify(tasks));
}
