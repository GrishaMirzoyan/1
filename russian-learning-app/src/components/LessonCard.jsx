import './LessonCard.css';

const LessonCard = ({ lesson, isCompleted, onStart }) => {
  return (
    <div className={`lesson-card ${isCompleted ? 'completed' : ''}`}>
      <div className="lesson-header">
        <div className="lesson-icon">
          {isCompleted ? '✓' : '📚'}
        </div>
        <div className="lesson-info">
          <h3 className="lesson-title">{lesson.title}</h3>
          <p className="lesson-exercises">{lesson.exercises.length} exercises</p>
        </div>
      </div>
      {!isCompleted ? (
        <button className="start-button" onClick={onStart}>
          Start Lesson
        </button>
      ) : (
        <div className="completed-badge">
          <span className="badge-icon">🏆</span>
          <span>Completed</span>
        </div>
      )}
    </div>
  );
};

export default LessonCard;
