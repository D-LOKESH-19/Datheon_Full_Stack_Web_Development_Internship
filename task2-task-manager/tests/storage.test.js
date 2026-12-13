import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  BACKUP_KEY,
  loadTasks,
  saveTasks,
  STORAGE_KEY,
} from '../src/services/storage.js';

const valid = { id: '1', title: 'Keep me' };

afterEach(() => vi.restoreAllMocks());

describe('storage', () => {
  it('saves and loads tasks', () => {
    expect(saveTasks([valid])).toBe(true);
    const { tasks, problem } = loadTasks();
    expect(tasks[0].title).toBe('Keep me');
    expect(problem).toBeNull();
  });

  it.each(['{not json', '{"a":1}', 'null'])('survives corrupted data: %s', (raw) => {
    window.localStorage.setItem(STORAGE_KEY, raw);
    expect(loadTasks()).toEqual({ tasks: [], problem: 'corrupted' });
    expect(window.localStorage.getItem(BACKUP_KEY)).toBe(raw);
  });

  it('keeps the good records and backs up the original', () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([valid, 42]));
    const { tasks, problem } = loadTasks();
    expect(tasks).toHaveLength(1);
    expect(problem).toBe('corrupted');
    expect(window.localStorage.getItem(BACKUP_KEY)).not.toBeNull();
  });

  it('reports blocked storage', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });
    expect(loadTasks()).toEqual({ tasks: [], problem: 'blocked' });
  });

  it('returns false when storage is full', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });
    expect(saveTasks([valid])).toBe(false);
  });
});
