import { errorMessage } from '../utils/messages.js';
import styles from './StatusMessage.module.css';

export default function StatusMessage({ status, error, onRetry }) {
  if (status === 'error') {
    return (
      <div className={styles.card} role="alert">
        <p>{errorMessage(error)}</p>
        {onRetry && (
          <button type="button" onClick={onRetry}>
            Retry
          </button>
        )}
      </div>
    );
  }

  const loading = status === 'loading';
  return (
    <div className={styles.card} role="status">
      {loading && <span className={styles.spinner} aria-hidden="true" />}
      <p>{loading ? 'Loading weather…' : 'Search for a city to see its weather.'}</p>
    </div>
  );
}
