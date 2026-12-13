import { isValidDateKey } from './dates.js';

export const CATEGORIES = ['Work', 'Personal', 'Study'];
export const MAX_TITLE_LENGTH = 120;

export function validateTitle(title) {
  const trimmed = title.trim();
  if (!trimmed) return 'Enter a task title.';
  if (trimmed.length > MAX_TITLE_LENGTH) {
    return `Keep the title to ${MAX_TITLE_LENGTH} characters or fewer.`;
  }
  return '';
}

// Stored data can be edited by hand or left over from an older version, so each
// record is repaired where safe and dropped (null) where it cannot be trusted.
export function sanitizeTask(raw, index) {
  if (!raw || typeof raw !== 'object') return null;
  if (typeof raw.id !== 'string' || !raw.id) return null;
  if (typeof raw.title !== 'string' || !raw.title.trim()) return null;

  return {
    id: raw.id,
    title: raw.title.trim().slice(0, MAX_TITLE_LENGTH),
    category: CATEGORIES.includes(raw.category) ? raw.category : 'Personal',
    dueDate: isValidDateKey(raw.dueDate) ? raw.dueDate : '',
    completed: raw.completed === true,
    createdAt: Number.isFinite(raw.createdAt) ? raw.createdAt : 0,
    order: Number.isFinite(raw.order) ? raw.order : index,
  };
}
