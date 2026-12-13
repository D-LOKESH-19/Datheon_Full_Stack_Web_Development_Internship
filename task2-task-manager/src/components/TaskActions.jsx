import { flushSync } from 'react-dom';
import styles from './TaskActions.module.css';

// Reordering moves DOM nodes, which can drop focus: apply the move first, then
// put focus back on the button that was pressed.
function moveAndKeepFocus(button, move) {
  if (!move) return;
  flushSync(move);
  button.focus();
}

export default function TaskActions({ task, move, editRef, onEdit, onDelete }) {
  return (
    <div className={styles.actions}>
      {move &&
        ['up', 'down'].map((direction) => (
          <button
            key={direction}
            type="button"
            aria-label={`Move "${task.title}" ${direction}`}
            aria-disabled={!move[direction]}
            onClick={(event) => moveAndKeepFocus(event.currentTarget, move[direction])}
          >
            {direction === 'up' ? '↑' : '↓'}
          </button>
        ))}
      <button
        type="button"
        ref={editRef}
        aria-label={`Edit "${task.title}"`}
        onClick={onEdit}
      >
        Edit
      </button>
      <button type="button" aria-label={`Delete "${task.title}"`} onClick={onDelete}>
        Delete
      </button>
    </div>
  );
}
