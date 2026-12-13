export const FILTERS = ['All', 'Active', 'Completed'];
export const SORT_MODES = [
  { value: 'focus', label: 'Today focus' },
  { value: 'due', label: 'Due date' },
  { value: 'manual', label: 'Manual' },
];

export function createTask(tasks, { title, category, dueDate }) {
  const lastOrder = tasks.reduce((max, task) => Math.max(max, task.order), -1);
  return {
    id: crypto.randomUUID(),
    title: title.trim(),
    category,
    dueDate,
    completed: false,
    createdAt: Date.now(),
    order: lastOrder + 1,
  };
}

export function updateTask(tasks, id, changes) {
  return tasks.map((task) => (task.id === id ? { ...task, ...changes } : task));
}

export function removeTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

export function restoreTask(tasks, restored) {
  if (tasks.some((task) => task.id === restored.id)) return tasks;
  return [...tasks, restored];
}

export function isOverdue(task, todayKey) {
  return !task.completed && task.dueDate !== '' && task.dueDate < todayKey;
}

export function filterTasks(tasks, filter, query) {
  const needle = query.trim().toLowerCase();
  return tasks.filter((task) => {
    if (filter === 'Active' && task.completed) return false;
    if (filter === 'Completed' && !task.completed) return false;
    return task.title.toLowerCase().includes(needle);
  });
}

const byOrder = (a, b) => a.order - b.order || a.createdAt - b.createdAt;

// Tasks without a date sort after every dated task.
const byDueDate = (a, b) =>
  (a.dueDate || '9999-99-99').localeCompare(b.dueDate || '9999-99-99') || byOrder(a, b);

function focusRank(task, todayKey) {
  if (task.completed) return 3;
  if (isOverdue(task, todayKey)) return 0;
  return task.dueDate === todayKey ? 1 : 2;
}

export function sortTasks(tasks, mode, todayKey) {
  const compare = {
    manual: byOrder,
    due: byDueDate,
    focus: (a, b) => focusRank(a, todayKey) - focusRank(b, todayKey) || byDueDate(a, b),
  }[mode];
  return [...tasks].sort(compare);
}

// Moves one task into another's position, then renumbers so `order` stays unique.
export function moveTask(tasks, id, targetId) {
  const ordered = [...tasks].sort(byOrder);
  const from = ordered.findIndex((task) => task.id === id);
  const to = ordered.findIndex((task) => task.id === targetId);
  if (from < 0 || to < 0 || from === to) return tasks;

  const [moved] = ordered.splice(from, 1);
  ordered.splice(to, 0, moved);
  return ordered.map((task, order) => ({ ...task, order }));
}

export function todayProgress(tasks, todayKey) {
  const dueToday = tasks.filter((task) => task.dueDate === todayKey);
  const done = dueToday.filter((task) => task.completed).length;
  return { done, total: dueToday.length };
}
