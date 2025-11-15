import { useState } from 'react';
import MultipleChoice from './MultipleChoice';
import FillInBlank from './FillInBlank';
import './Lesson.css';

const Lesson = ({ lesson, onComplete, onExit }) => {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentExercise = lesson.exercises[currentExerciseIndex];
  const totalExercises = lesson.exercises.length;
  const progress = ((currentExerciseIndex + 1) / totalExercises) * 100;

  const handleAnswer = (isCorrect) => {
    if (isCorrect) {
      setCorrectAnswers(prev => prev + 1);
    }

    setTimeout(() => {
      if (currentExerciseIndex < totalExercises - 1) {
        setCurrentExerciseIndex(prev => prev + 1);
      } else {
        setIsCompleted(true);
      }
    }, 1500);
  };

  const handleFinish = () => {
    onComplete();
  };

  if (isCompleted) {
    const score = Math.round((correctAnswers / totalExercises) * 100);

    return (
      <div className="lesson-complete">
        <div className="complete-content">
          <div className="trophy">🏆</div>
          <h1>Lesson Complete!</h1>
          <div className="score">
            <div className="score-circle">
              <span className="score-number">{score}%</span>
            </div>
            <p className="score-text">
              You got {correctAnswers} out of {totalExercises} correct!
            </p>
          </div>
          <div className="complete-actions">
            <button className="finish-button" onClick={handleFinish}>
              Continue
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="lesson">
      <div className="lesson-header-bar">
        <button className="exit-button" onClick={onExit}>
          ✕
        </button>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="exercise-counter">
          {currentExerciseIndex + 1}/{totalExercises}
        </div>
      </div>

      <div className="lesson-content">
        <div className="lesson-title-header">
          <h2>{lesson.title}</h2>
        </div>

        <div className="exercise-container">
          {currentExercise.type === 'multipleChoice' ? (
            <MultipleChoice exercise={currentExercise} onAnswer={handleAnswer} />
          ) : (
            <FillInBlank exercise={currentExercise} onAnswer={handleAnswer} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Lesson;
