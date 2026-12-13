import { useEffect, useRef, useState } from 'react';
import { formatDateKey } from '../utils/dates.js';
import { isOverdue } from '../utils/tasks.js';
import TaskActions from './TaskActions.jsx';
import TaskEditForm from './TaskEditForm.jsx';
import styles from './TaskItem.module.css';

export default function TaskItem({ task, today, move, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);
  const editButton = useRef(null);
  const wasEditing = useRef(false);
  const overdue = isOverdue(task, today);

  // Return keyboard focus to where the user was before editing.
  useEffect(() => {
    if (wasEditing.current && !editing) editButton.current.focus();
    wasEditing.current = editing;
  }, [editing]);

  function save(changes) {
    onEdit(task.id, changes);
    setEditing(false);
  }

  if (editing) {
    return (
      <li className={styles.item}>
        <TaskEditForm task={task} onSave={save} onCancel={() => setEditing(false)} />
      </li>
    );
  }

  const dragProps = move && {
    draggable: true,
    onDragStart: (event) => event.dataTransfer.setData('text/plain', task.id),
    onDragOver: (event) => event.preventDefault(),
    onDrop: (event) => {
      event.preventDefault();
      move.drop(event.dataTransfer.getData('text/plain'));
    },
  };

  return (
    <li
      className={`${styles.item} ${justCompleted ? styles.completing : ''}`}
      {...dragProps}
    >
      <input
        type="checkbox"
        className={`${styles.checkbox} ${justCompleted ? styles.pop : ''}`}
        checked={task.completed}
        aria-label={`Mark "${task.title}" complete`}
        onChange={(event) => {
          setJustCompleted(event.target.checked);
          onEdit(task.id, { completed: event.target.checked });
        }}
      />
      <div className={styles.details}>
        <span className={task.completed ? styles.done : styles.title}>{task.title}</span>
        <div className={styles.meta}>
          <span className={styles.chip}>{task.category}</span>
          {task.dueDate && (
            <span className={overdue ? styles.overdue : undefined}>
              {overdue && 'Overdue · '}
              {formatDateKey(task.dueDate, today)}
            </span>
          )}
        </div>
      </div>
      <TaskActions
        task={task}
        move={move}
        editRef={editButton}
        onEdit={() => setEditing(true)}
        onDelete={() => onDelete(task)}
      />
    </li>
  );
}
