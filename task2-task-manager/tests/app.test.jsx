import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from '../src/App.jsx';
import { STORAGE_KEY } from '../src/services/storage.js';

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

const rows = () => screen.queryAllByRole('listitem');
const titles = () =>
  rows().map((row) =>
    within(row).getByRole('checkbox').getAttribute('aria-label').split('"').at(1),
  );

const addTask = (user, title) =>
  user.type(screen.getByLabelText('New task'), `${title}{Enter}`);

function setup() {
  const view = render(<App />);
  return { user: userEvent.setup(), ...view };
}

describe('App', () => {
  it('shows an empty state, then adds a task with Enter', async () => {
    const { user } = setup();
    expect(screen.getByText(/No tasks yet/)).toBeInTheDocument();
    await addTask(user, 'Buy milk');
    expect(titles()).toEqual(['Buy milk']);
    expect(screen.getByLabelText('New task')).toHaveValue('');
  });

  it('rejects a blank title', async () => {
    const { user } = setup();
    await addTask(user, '   ');
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a task title.');
    expect(rows()).toHaveLength(0);
  });

  it('edits with Enter and cancels with Escape', async () => {
    const { user } = setup();
    await addTask(user, 'Draft');

    await user.click(screen.getByRole('button', { name: 'Edit "Draft"' }));
    await user.clear(screen.getByLabelText('Task title'));
    await user.type(screen.getByLabelText('Task title'), 'Final{Enter}');
    expect(titles()).toEqual(['Final']);
    expect(screen.getByRole('button', { name: 'Edit "Final"' })).toHaveFocus();

    await user.click(screen.getByRole('button', { name: 'Edit "Final"' }));
    await user.type(screen.getByLabelText('Task title'), ' changed{Escape}');
    expect(titles()).toEqual(['Final']);
  });

  it('filters completed tasks and searches by title', async () => {
    const { user } = setup();
    await addTask(user, 'Alpha');
    await addTask(user, 'Beta');
    await user.click(screen.getByRole('checkbox', { name: 'Mark "Alpha" complete' }));

    await user.click(screen.getByRole('button', { name: 'Active' }));
    expect(titles()).toEqual(['Beta']);
    await user.click(screen.getByRole('button', { name: 'Completed' }));
    expect(titles()).toEqual(['Alpha']);

    await user.type(screen.getByRole('searchbox'), 'zzz');
    expect(screen.getByText('No tasks match “zzz”.')).toBeInTheDocument();
  });

  it('saves a completion at once but keeps the row briefly under Active', () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([{ id: '1', title: 'Ship' }]),
    );
    vi.useFakeTimers();
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Active' }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'Mark "Ship" complete' }));

    expect(window.localStorage.getItem(STORAGE_KEY)).toContain('"completed":true');
    expect(screen.getByRole('checkbox')).toBeChecked();
    act(() => vi.advanceTimersByTime(400));
    expect(rows()).toHaveLength(0);
  });

  it('marks a past due date as overdue', async () => {
    const { user } = setup();
    fireEvent.change(screen.getByLabelText('Due date'), {
      target: { value: '2020-01-01' },
    });
    await addTask(user, 'Old');
    expect(within(rows()[0]).getByText(/Overdue/)).toBeInTheDocument();
  });

  it('reorders with the buttons in Manual sort only', async () => {
    const { user } = setup();
    await addTask(user, 'One');
    await addTask(user, 'Two');
    expect(screen.queryByRole('button', { name: /Move/ })).not.toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText('Sort'), 'manual');
    await user.click(screen.getByRole('button', { name: 'Move "Two" up' }));
    expect(titles()).toEqual(['Two', 'One']);
    expect(screen.getByRole('button', { name: 'Move "Two" up' })).toHaveFocus();
  });

  it('keeps tasks after a reload', async () => {
    const { user, unmount } = setup();
    await addTask(user, 'Persist');
    unmount();
    render(<App />);
    expect(titles()).toEqual(['Persist']);
  });

  it('undoes a delete', async () => {
    const { user } = setup();
    await addTask(user, 'Oops');
    await user.click(screen.getByRole('button', { name: 'Delete "Oops"' }));
    expect(rows()).toHaveLength(0);
    await user.click(screen.getByRole('button', { name: 'Undo' }));
    expect(titles()).toEqual(['Oops']);
  });

  it('removes the undo option after 5 seconds', () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([{ id: '1', title: 'Gone' }]),
    );
    vi.useFakeTimers();
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Delete "Gone"' }));

    act(() => vi.advanceTimersByTime(4999));
    expect(screen.getByRole('button', { name: 'Undo' })).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.queryByRole('button', { name: 'Undo' })).not.toBeInTheDocument();
  });

  it('warns about corrupted data and still works', async () => {
    window.localStorage.setItem(STORAGE_KEY, '{broken');
    const { user } = setup();
    expect(screen.getByRole('alert')).toHaveTextContent('unreadable');
    await addTask(user, 'Fresh');
    expect(titles()).toEqual(['Fresh']);
  });

  it('warns when a save fails', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });
    const { user } = setup();
    await addTask(user, 'Unsaved');
    expect(screen.getByRole('alert')).toHaveTextContent('Could not save');
  });
});
