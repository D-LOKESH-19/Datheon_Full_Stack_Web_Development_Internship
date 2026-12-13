import { useState } from 'react';
import { submitOnSelectEnter } from '../utils/keyboard.js';
import { CATEGORIES, MAX_TITLE_LENGTH, validateTitle } from '../utils/validation.js';
import styles from './TaskForm.module.css';

export default function TaskForm({ onAdd, titleRef }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Personal');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const problem = validateTitle(title);
    setError(problem);
    if (problem) return;
    onAdd({ title, category, dueDate });
    setTitle('');
    setDueDate('');
    titleRef.current.focus();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} onKeyDown={submitOnSelectEnter}>
      <label className={styles.title}>
        New task
        <input
          ref={titleRef}
          value={title}
          maxLength={MAX_TITLE_LENGTH}
          placeholder="What needs doing?"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'new-task-error' : undefined}
          onChange={(event) => {
            setTitle(event.target.value);
            setError('');
          }}
        />
      </label>
      <label className={styles.field}>
        Category
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          {CATEGORIES.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <label className={styles.field}>
        Due date
        <input
          type="date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
        />
      </label>
      <button type="submit" className={styles.add}>
        Add
      </button>
      {error && (
        <p id="new-task-error" role="alert" className={styles.error}>
          {error}
        </p>
      )}
    </form>
  );
}
