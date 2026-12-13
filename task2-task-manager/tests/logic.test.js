import { describe, expect, it } from 'vitest';
import { formatDateKey, isValidDateKey, toDateKey } from '../src/utils/dates.js';
import {
  createTask,
  filterTasks,
  isOverdue,
  moveTask,
  restoreTask,
  sortTasks,
  todayProgress,
} from '../src/utils/tasks.js';
import { sanitizeTask, validateTitle } from '../src/utils/validation.js';

const TODAY = '2026-06-15';
const task = (id, overrides = {}) => ({
  id,
  title: id,
  category: 'Work',
  dueDate: '',
  completed: false,
  createdAt: 0,
  order: 0,
  ...overrides,
});
const ids = (list) => list.map((item) => item.id);

describe('dates', () => {
  it('uses the local calendar date just before and after midnight', () => {
    expect(toDateKey(new Date(2026, 0, 1, 0, 5))).toBe('2026-01-01');
    expect(toDateKey(new Date(2026, 0, 1, 23, 55))).toBe('2026-01-01');
  });

  it('rejects impossible or malformed dates', () => {
    expect(isValidDateKey('2026-02-31')).toBe(false);
    expect(isValidDateKey('tomorrow')).toBe(false);
    expect(isValidDateKey('2028-02-29')).toBe(true);
  });

  it('labels today', () => {
    expect(formatDateKey(TODAY, TODAY)).toBe('Today');
  });
});

describe('validation', () => {
  it('rejects blank and overlong titles', () => {
    expect(validateTitle('   ')).not.toBe('');
    expect(validateTitle('a'.repeat(121))).not.toBe('');
    expect(validateTitle('a'.repeat(120))).toBe('');
  });

  it('repairs bad fields and drops unusable records', () => {
    expect(sanitizeTask(null, 0)).toBeNull();
    expect(sanitizeTask({ id: '1', title: '  ' }, 0)).toBeNull();
    const repaired = sanitizeTask(
      { id: '1', title: 'x', category: 'Other', dueDate: 'soon' },
      3,
    );
    expect(repaired).toMatchObject({
      category: 'Personal',
      dueDate: '',
      completed: false,
      order: 3,
    });
  });
});

describe('tasks', () => {
  it('creates a trimmed task at the end of the manual order', () => {
    const fields = { title: '  Read  ', category: 'Study', dueDate: '' };
    const created = createTask([task('a', { order: 4 })], fields);
    expect(created).toMatchObject({ title: 'Read', order: 5, completed: false });
  });

  it('treats only open, past-dated tasks as overdue', () => {
    const past = { dueDate: '2026-06-14' };
    expect(isOverdue(task('a', past), TODAY)).toBe(true);
    expect(isOverdue(task('a', { dueDate: TODAY }), TODAY)).toBe(false);
    expect(isOverdue(task('a', { ...past, completed: true }), TODAY)).toBe(false);
  });

  it('filters by status and title', () => {
    const list = [task('Milk'), task('Maths', { completed: true })];
    expect(ids(filterTasks(list, 'Active', ''))).toEqual(['Milk']);
    expect(ids(filterTasks(list, 'Completed', ''))).toEqual(['Maths']);
    expect(ids(filterTasks(list, 'All', ' mat '))).toEqual(['Maths']);
  });

  const unsorted = [
    task('none', { order: 0 }),
    task('later', { dueDate: '2026-07-01', order: 1 }),
    task('today', { dueDate: TODAY, order: 2 }),
    task('late', { dueDate: '2026-06-01', order: 3 }),
    task('done', { dueDate: '2026-05-01', completed: true, order: 4 }),
  ];

  it('puts overdue then today first in Today focus', () => {
    const sorted = sortTasks(unsorted, 'focus', TODAY);
    expect(ids(sorted)).toEqual(['late', 'today', 'later', 'none', 'done']);
  });

  it('sorts by due date with undated tasks last', () => {
    const sorted = sortTasks(unsorted, 'due', TODAY);
    expect(ids(sorted)).toEqual(['done', 'late', 'today', 'later', 'none']);
  });

  it('moves a task to another position and renumbers', () => {
    const moved = sortTasks(moveTask(unsorted, 'late', 'none'), 'manual', TODAY);
    expect(ids(moved)).toEqual(['late', 'none', 'later', 'today', 'done']);
    expect(moveTask(unsorted, 'missing', 'none')).toBe(unsorted);
  });

  it('does not restore a task twice', () => {
    const list = [task('a')];
    expect(restoreTask(list, task('a'))).toBe(list);
  });

  it('counts progress for tasks due today only', () => {
    const list = [
      task('a', { dueDate: TODAY, completed: true }),
      task('b', { dueDate: TODAY }),
      task('c'),
    ];
    expect(todayProgress(list, TODAY)).toEqual({ done: 1, total: 2 });
  });
});
