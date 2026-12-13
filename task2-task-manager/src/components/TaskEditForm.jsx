import { useState } from 'react';
import { submitOnSelectEnter } from '../utils/keyboard.js';
import { CATEGORIES, MAX_TITLE_LENGTH, validateTitle } from '../utils/validation.js';
import styles from './TaskEditForm.module.css';

export default function TaskEditForm({ task, onSave, onCancel }) {
  const [title, setTitle] = useState(task.title);
  const [category, setCategory] = useState(task.category);
  const [dueDate, setDueDate] = useState(task.dueDate);
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const problem = validateTitle(title);
    setError(problem);
    if (!problem) onSave({ title: title.trim(), category, dueDate });
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') onCancel();
    else submitOnSelectEnter(event);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} onKeyDown={handleKeyDown}>
      <input
        className={styles.title}
        aria-label="Task title"
        aria-invalid={Boolean(error)}
        value={title}
        maxLength={MAX_TITLE_LENGTH}
        autoFocus
        onChange={(event) => setTitle(event.target.value)}
      />
      <select
        aria-label="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {CATEGORIES.map((name) => (
          <option key={name}>{name}</option>
        ))}
      </select>
      <input
        type="date"
        aria-label="Due date"
        value={dueDate}
        onChange={(event) => setDueDate(event.target.value)}
      />
      <button type="submit">Save</button>
      <button type="button" onClick={onCancel}>
        Cancel
      </button>
      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}
    </form>
  );
}
