import styles from './UnitToggle.module.css';

export default function UnitToggle({ unit, onChange }) {
  return (
    <div className={styles.toggle} role="group" aria-label="Temperature unit">
      {['C', 'F'].map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={unit === option}
          onClick={() => onChange(option)}
        >
          °{option}
        </button>
      ))}
    </div>
  );
}
