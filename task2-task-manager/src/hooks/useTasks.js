import { useEffect, useState } from 'react';
import {
  loadFromLocalStorage,
  saveToLocalStorage,
  STORAGE_MESSAGES,
} from '../services/storage.js';
import {
  createTask,
  moveTask,
  removeTask,
  restoreTask,
  updateTask,
} from '../utils/tasks.js';

export function useTasks() {
  const [initial] = useState(loadFromLocalStorage);
  const [tasks, setTasks] = useState(initial.tasks);
  const [saveFailed, setSaveFailed] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reports the result of writing to storage
    setSaveFailed(!saveToLocalStorage(tasks));
  }, [tasks]);

  const loadWarning = initial.problem ? STORAGE_MESSAGES[initial.problem] : '';
  const saveWarning = saveFailed ? STORAGE_MESSAGES.full : '';

  return {
    tasks,
    // A blocked browser also fails to save; showing one message is enough.
    warning: loadWarning || saveWarning,
    addTask: (fields) => setTasks((list) => [...list, createTask(list, fields)]),
    editTask: (id, changes) => setTasks((list) => updateTask(list, id, changes)),
    deleteTask: (id) => setTasks((list) => removeTask(list, id)),
    restore: (task) => setTasks((list) => restoreTask(list, task)),
    reorder: (id, targetId) => setTasks((list) => moveTask(list, id, targetId)),
  };
}
