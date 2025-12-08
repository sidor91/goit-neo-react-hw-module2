import styles from './Feedback.module.css';

export default function Feedback({ feedback, totalFeedback, positiveFeedback }) {
  return <ul className={styles.feedbackList}>
    {Object.entries(feedback).map(([key, value]) => (
      <li key={key}>
        <p>{key}: {value}</p>
      </li>
    ))}
    <li><p>Total: {totalFeedback}</p></li>
    <li><p>Positive: {positiveFeedback}%</p></li>
  </ul>
}