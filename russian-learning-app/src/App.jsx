import { useState, useEffect } from 'react';
import LessonCard from './components/LessonCard';
import Lesson from './components/Lesson';
import { lessonsData, getLessonsForDay, getTotalDays } from './data/lessons';
import './App.css';

function App() {
  const [currentDay, setCurrentDay] = useState(1);
  const [completedLessons, setCompletedLessons] = useState(new Set());
  const [activeLesson, setActiveLesson] = useState(null);
  const [startDate, setStartDate] = useState(null);

  // Initialize or load progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('russianLearningProgress');
    if (savedProgress) {
      const progress = JSON.parse(savedProgress);
      setCompletedLessons(new Set(progress.completedLessons));
      setStartDate(new Date(progress.startDate));
    } else {
      const today = new Date();
      setStartDate(today);
      localStorage.setItem('russianLearningProgress', JSON.stringify({
        completedLessons: [],
        startDate: today.toISOString()
      }));
    }
  }, []);

  // Calculate current day based on start date
  useEffect(() => {
    if (!startDate) return;

    const today = new Date();
    const start = new Date(startDate);

    // Reset time to midnight for accurate day calculation
    today.setHours(0, 0, 0, 0);
    start.setHours(0, 0, 0, 0);

    const daysDifference = Math.floor((today - start) / (1000 * 60 * 60 * 24)) + 1;
    const calculatedDay = Math.min(daysDifference, getTotalDays());

    setCurrentDay(calculatedDay);
  }, [startDate]);

  // Save progress to localStorage whenever completedLessons changes
  useEffect(() => {
    if (startDate) {
      localStorage.setItem('russianLearningProgress', JSON.stringify({
        completedLessons: Array.from(completedLessons),
        startDate: startDate.toISOString()
      }));
    }
  }, [completedLessons, startDate]);

  const todaysLessons = getLessonsForDay(currentDay);
  const completedToday = todaysLessons.filter(lesson =>
    completedLessons.has(lesson.id)
  ).length;

  const handleStartLesson = (lesson) => {
    setActiveLesson(lesson);
  };

  const handleCompleteLesson = () => {
    setCompletedLessons(prev => new Set([...prev, activeLesson.id]));
    setActiveLesson(null);
  };

  const handleExitLesson = () => {
    setActiveLesson(null);
  };

  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      setCompletedLessons(new Set());
      const today = new Date();
      setStartDate(today);
      localStorage.setItem('russianLearningProgress', JSON.stringify({
        completedLessons: [],
        startDate: today.toISOString()
      }));
      setCurrentDay(1);
    }
  };

  if (activeLesson) {
    return (
      <Lesson
        lesson={activeLesson}
        onComplete={handleCompleteLesson}
        onExit={handleExitLesson}
      />
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="title-icon">🇷🇺</span>
            Learn Russian
          </h1>
          <p className="app-subtitle">Master Russian one lesson at a time</p>
        </div>
      </header>

      <main className="app-main">
        <div className="day-info">
          <div className="day-badge">
            <span className="day-label">Day</span>
            <span className="day-number">{currentDay}</span>
          </div>
          <div className="progress-info">
            <h2>Today's Lessons</h2>
            <p className="progress-text">
              {completedToday === todaysLessons.length ? (
                <span className="all-complete">🎉 All lessons completed for today!</span>
              ) : (
                <span>{completedToday} / {todaysLessons.length} completed</span>
              )}
            </p>
          </div>
        </div>

        <div className="lessons-grid">
          {todaysLessons.map(lesson => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              isCompleted={completedLessons.has(lesson.id)}
              onStart={() => handleStartLesson(lesson)}
            />
          ))}
        </div>

        {todaysLessons.length === 0 && (
          <div className="no-lessons">
            <p>🎓 You've completed all available lessons!</p>
            <p>Check back tomorrow for more content.</p>
          </div>
        )}

        <div className="app-footer">
          <button className="reset-button" onClick={handleResetProgress}>
            Reset Progress
          </button>
          <p className="footer-note">
            Progress is saved automatically. Come back tomorrow for new lessons!
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
