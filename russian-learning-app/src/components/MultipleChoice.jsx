import { useState } from 'react';
import './MultipleChoice.css';

const MultipleChoice = ({ exercise, onAnswer }) => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleAnswer = (option) => {
    if (isAnswered) return;

    setSelectedAnswer(option);
    setIsAnswered(true);

    const isCorrect = option === exercise.correctAnswer;
    setTimeout(() => {
      onAnswer(isCorrect);
    }, 1500);
  };

  const getButtonClass = (option) => {
    if (!isAnswered) return '';
    if (option === exercise.correctAnswer) return 'correct';
    if (option === selectedAnswer && option !== exercise.correctAnswer) return 'incorrect';
    return '';
  };

  return (
    <div className="multiple-choice">
      <div className="question">
        <h3>{exercise.question}</h3>
        {exercise.russian && (
          <div className="russian-text">{exercise.russian}</div>
        )}
      </div>
      <div className="options">
        {exercise.options.map((option, index) => (
          <button
            key={index}
            className={`option-button ${getButtonClass(option)}`}
            onClick={() => handleAnswer(option)}
            disabled={isAnswered}
          >
            {option}
          </button>
        ))}
      </div>
      {isAnswered && (
        <div className={`feedback ${selectedAnswer === exercise.correctAnswer ? 'success' : 'error'}`}>
          {selectedAnswer === exercise.correctAnswer ? (
            <div>
              <span className="icon">✓</span>
              <span>Correct! {exercise.translation}</span>
            </div>
          ) : (
            <div>
              <span className="icon">✗</span>
              <span>The correct answer is: {exercise.correctAnswer}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MultipleChoice;
