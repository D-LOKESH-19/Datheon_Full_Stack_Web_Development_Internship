import styles from './MetricCard.module.css';

export default function MetricCard({ label, value }) {
  return (
    <div className={styles.card}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
