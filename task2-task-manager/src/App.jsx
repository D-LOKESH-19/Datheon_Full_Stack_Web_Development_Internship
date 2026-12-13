import { useEffect, useRef, useState } from 'react';
import FilterTabs from './components/FilterTabs.jsx';
import ProgressBar from './components/ProgressBar.jsx';
import SearchBar from './components/SearchBar.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import UndoToast from './components/UndoToast.jsx';
import { useLingering } from './hooks/useLingering.js';
import { useTasks } from './hooks/useTasks.js';
import { useToday } from './hooks/useToday.js';
import { useUndoDelete } from './hooks/useUndoDelete.js';
import { parseDateKey } from './utils/dates.js';
import { emptyMessage } from './utils/messages.js';
import { filterTasks, sortTasks, todayProgress } from './utils/tasks.js';
import styles from './App.module.css';

const HEADER_DATE = { weekday: 'long', day: 'numeric', month: 'long' };

export default function App() {
  const { tasks, warning, addTask, editTask, deleteTask, restore, reorder } = useTasks();
  const { deleted, remember, clear } = useUndoDelete();
  const today = useToday();
  const lingering = useLingering();
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('focus');
  const titleRef = useRef(null);
  const main = useRef(null);
  const hadToast = useRef(false);

  // Lingering tasks are filtered and sorted as if still open.
  const placed = tasks.map((task) =>
    lingering.ids.includes(task.id) ? { ...task, completed: false } : task,
  );
  const visible = sortTasks(filterTasks(placed, filter, query), sort, today).map(
    ({ id }) => tasks.find((task) => task.id === id),
  );

  // When the toast disappears, don't leave keyboard focus stranded on the page body.
  useEffect(() => {
    if (!deleted && hadToast.current && document.activeElement === document.body) {
      main.current.focus();
    }
    hadToast.current = Boolean(deleted);
  }, [deleted]);

  function handleEdit(id, changes) {
    if (changes.completed) lingering.linger(id);
    editTask(id, changes);
  }

  function handleFilterChange(next) {
    lingering.clear();
    setFilter(next);
  }

  function handleDelete(task) {
    deleteTask(task.id);
    remember(task);
  }

  function handleUndo(task) {
    restore(task);
    clear();
  }

  return (
    <main ref={main} tabIndex={-1} className={styles.page}>
      <header className={styles.header}>
        <h1>Tasks</h1>
        <p className={styles.date}>
          {parseDateKey(today).toLocaleDateString('en-GB', HEADER_DATE)}
        </p>
        <ProgressBar {...todayProgress(tasks, today)} />
      </header>

      {warning && (
        <p role="alert" className={styles.warning}>
          {warning}
        </p>
      )}

      <TaskForm onAdd={addTask} titleRef={titleRef} />
      <FilterTabs value={filter} onChange={handleFilterChange} />
      <SearchBar
        query={query}
        onQueryChange={setQuery}
        sort={sort}
        onSortChange={setSort}
      />

      {visible.length ? (
        <TaskList
          tasks={visible}
          today={today}
          canReorder={sort === 'manual'}
          onReorder={reorder}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ) : (
        <p className={styles.empty}>{emptyMessage(filter, query)}</p>
      )}

      {deleted && <UndoToast task={deleted} onUndo={handleUndo} />}
    </main>
  );
}
