import { useState } from 'react';
import './FillInBlank.css';

const FillInBlank = ({ exercise, onAnswer }) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isAnswered || !userAnswer.trim()) return;

    const correct = userAnswer.trim().toLowerCase() === exercise.correctAnswer.toLowerCase();
    setIsCorrect(correct);
    setIsAnswered(true);

    setTimeout(() => {
      onAnswer(correct);
    }, 1500);
  };

  return (
    <div className="fill-in-blank">
      <div className="question">
        <h3>{exercise.question}</h3>
        {exercise.hint && !isAnswered && (
          <div className="hint">💡 Hint: {exercise.hint}</div>
        )}
      </div>
      <form onSubmit={handleSubmit} className="answer-form">
        <div className="sentence-container">
          <input
            type="text"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            disabled={isAnswered}
            className={`answer-input ${isAnswered ? (isCorrect ? 'correct' : 'incorrect') : ''}`}
            placeholder="Type your answer..."
            autoFocus
          />
        </div>
        <button
          type="submit"
          className="submit-button"
          disabled={isAnswered || !userAnswer.trim()}
        >
          Check Answer
        </button>
      </form>
      {isAnswered && (
        <div className={`feedback ${isCorrect ? 'success' : 'error'}`}>
          {isCorrect ? (
            <div>
              <span className="icon">✓</span>
              <span>Correct! "{exercise.correctAnswer}" means "{exercise.translation}"</span>
            </div>
          ) : (
            <div>
              <span className="icon">✗</span>
              <span>The correct answer is: {exercise.correctAnswer} ({exercise.translation})</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FillInBlank;
