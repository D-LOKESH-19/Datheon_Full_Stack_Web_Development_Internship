import { useEffect, useRef } from 'react';
import styles from './UndoToast.module.css';

export default function UndoToast({ task, onUndo }) {
  const button = useRef(null);

  // The deleted row took focus with it; offer Undo to keyboard users straight away.
  useEffect(() => {
    button.current.focus();
  }, [task]);

  return (
    <div className={styles.toast}>
      <span id="undo-message" className={styles.message}>
        Deleted “{task.title}”
      </span>
      <button
        type="button"
        ref={button}
        aria-describedby="undo-message"
        onClick={() => onUndo(task)}
      >
        Undo
      </button>
    </div>
  );
}
