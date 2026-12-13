import styles from './ProgressBar.module.css';

export default function ProgressBar({ done, total }) {
  const label = total ? `${done} of ${total} due today done` : 'No tasks due today';

  return (
    <div className={styles.wrapper}>
      <span id="progress-label">{label}</span>
      <progress
        className={styles.bar}
        value={done}
        max={total || 1}
        aria-labelledby="progress-label"
      />
    </div>
  );
}
