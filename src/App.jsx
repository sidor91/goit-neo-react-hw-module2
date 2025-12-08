import { useState } from 'react'
import Description from './components/Description/Description'
import Options from './components/Options/Options'
import Feedback from './components/Feedback/Feedback'
import Notification from './components/Notification/Notification';
import { initialFeedback } from './constants';


function App() {
  const [feedback, setFeedback] = useState(JSON.parse(localStorage.getItem('feedback')) || initialFeedback);
  const totalFeedback = Object.values(feedback).reduce((a, b) => a + b, 0);
  const positiveFeedback = Math.round((feedback.good / totalFeedback) * 100);


  const updateFeedback = feedbackType => {
    setFeedback(prev => {
      const updatedFeedback = {
        ...prev,
        [feedbackType]: prev[feedbackType] + 1
      }
      localStorage.setItem('feedback', JSON.stringify(updatedFeedback));
      return updatedFeedback
    });
  }

  const resetTotalFeedback = () => {
    setFeedback(initialFeedback);
    localStorage.setItem('feedback', JSON.stringify(initialFeedback));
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
