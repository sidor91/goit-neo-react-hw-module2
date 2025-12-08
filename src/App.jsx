import { useEffect, useState } from 'react'
import Description from './components/Description/Description'
import Options from './components/Options/Options'
import Feedback from './components/Feedback/Feedback'
import Notification from './components/Notification/Notification';
import { initialFeedback } from './constants';


function App() {
  const [feedback, setFeedback] = useState(() => {
    const savedFeedback = localStorage.getItem('feedback');

    if (savedFeedback) {
      return JSON.parse(savedFeedback);
    }

    return initialFeedback;
  });
  const totalFeedback = Object.values(feedback).reduce((a, b) => a + b, 0);
  const positiveFeedback = Math.round((feedback.good / totalFeedback) * 100);

  useEffect(() => {
    localStorage.setItem('feedback', JSON.stringify(feedback))
  }, [feedback])

  const updateFeedback = feedbackType => {
    setFeedback(prev => {
      const updatedFeedback = {
        ...prev,
        [feedbackType]: prev[feedbackType] + 1
      }
      
      return updatedFeedback;
    });
  }

  const resetTotalFeedback = () => {
    setFeedback(initialFeedback);
  }

  return (
    <>
      <Description />
      <Options
        feedbackKeys={Object.keys(feedback)}
        setFeedback={updateFeedback}
        totalFeedback={totalFeedback}
        resetTotalFeedback={resetTotalFeedback}
      />
      {totalFeedback > 0 ?
        <Feedback feedback={feedback} totalFeedback={totalFeedback} positiveFeedback={positiveFeedback} /> :
        <Notification />
      }
    </>
  )
}

export default App
