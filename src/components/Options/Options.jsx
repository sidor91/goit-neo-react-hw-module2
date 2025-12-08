import styles from './Options.module.css';

export default function Options({ feedbackKeys, setFeedback, totalFeedback, resetTotalFeedback }) {
  return (
    <ul className={styles.feedbackOptionsList}>
      {feedbackKeys.map((key) => (
        <li key={key}>
          <button
            onClick={() =>
              setFeedback(key)
            }
          >
            {key}
          </button>
        </li>
      ))}
      {totalFeedback > 0 && <li><button onClick={() => resetTotalFeedback()}>Reset</button></li>}
    </ul>
  );
}