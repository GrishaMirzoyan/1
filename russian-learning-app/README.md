# 🇷🇺 Learn Russian - Duolingo-Style Web App

A simple, interactive web application for learning Russian vocabulary and phrases, inspired by Duolingo. The app provides four daily lessons with multiple-choice and fill-in-the-blank exercises to help you master Russian one lesson at a time.

## Features

- **Daily Lessons**: Four new lessons available each day
- **Interactive Exercises**: Two types of exercises:
  - Multiple-choice questions
  - Fill-in-the-blank translations
- **Progress Tracking**: Automatically saves your progress using localStorage
- **Beautiful UI**: Duolingo-inspired design with smooth animations
- **Responsive Design**: Works on desktop and mobile devices
- **Day-Based Learning**: New lessons unlock as days progress

## How It Works

1. **Day 1**: When you first open the app, you'll see 4 lessons for Day 1
2. **Complete Lessons**: Click "Start Lesson" to begin. Answer all exercises in the lesson
3. **Track Progress**: Completed lessons are marked with a checkmark and trophy icon
4. **Daily Progression**: Come back the next day for 4 new lessons (Day 2, Day 3, etc.)
5. **Reset Anytime**: Use the "Reset Progress" button to start over

## Tech Stack

- **React** - Frontend framework
- **Vite** - Build tool and dev server
- **CSS3** - Styling with gradients and animations
- **localStorage** - Progress persistence (no backend required)

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (version 14 or higher)
- **npm** (comes with Node.js)

To check if you have Node.js and npm installed, run:

```bash
node --version
npm --version
```

## Installation & Setup

1. **Navigate to the project directory**:
   ```bash
   cd russian-learning-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open the app in your browser**:
   - The terminal will display a local URL (typically `http://localhost:5173`)
   - Open this URL in your web browser

## Available Scripts

In the project directory, you can run:

### `npm run dev`
Runs the app in development mode.
Open [http://localhost:5173](http://localhost:5173) to view it in your browser.
The page will reload when you make changes.

### `npm run build`
Builds the app for production to the `dist` folder.
It correctly bundles React in production mode and optimizes the build for the best performance.

### `npm run preview`
Locally preview the production build.
Run this after `npm run build` to test the production version.

## Project Structure

```
russian-learning-app/
├── src/
│   ├── components/
│   │   ├── LessonCard.jsx        # Lesson overview card component
│   │   ├── LessonCard.css
│   │   ├── Lesson.jsx             # Main lesson view with exercises
│   │   ├── Lesson.css
│   │   ├── MultipleChoice.jsx     # Multiple choice exercise
│   │   ├── MultipleChoice.css
│   │   ├── FillInBlank.jsx        # Fill-in-the-blank exercise
│   │   └── FillInBlank.css
│   ├── data/
│   │   └── lessons.js             # Lesson data with Russian content
│   ├── App.jsx                    # Main app component
│   ├── App.css                    # App styling
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Global styles
├── package.json
├── vite.config.js
└── README.md
```

## Lesson Content

The app currently includes **4 days of content** with **4 lessons per day** (16 lessons total):

### Day 1
- Greetings & Basic Phrases
- Numbers 1-5
- Common Words
- Family Words

### Day 2
- Colors
- Food & Drinks
- Days of the Week
- Common Verbs

### Day 3
- Animals
- Weather
- House & Home
- Time Expressions

### Day 4
- Pronouns
- Emotions & Feelings
- Body Parts
- Places

## Adding More Lessons

To add more lessons, edit `src/data/lessons.js`:

```javascript
{
  id: 17,              // Unique lesson ID
  day: 5,              // Day number
  title: "Your Topic",
  exercises: [
    {
      type: "multipleChoice",
      question: "Your question?",
      russian: "Русский",
      options: ["Option 1", "Option 2", "Option 3", "Option 4"],
      correctAnswer: "Option 1",
      translation: "English"
    },
    {
      type: "fillInBlank",
      question: "Fill in the blank",
      sentence: "___",
      correctAnswer: "answer",
      translation: "English translation",
      hint: "Optional hint"
    }
  ]
}
```

## Features Explained

### Progress Tracking
- Progress is automatically saved to your browser's localStorage
- Your start date is tracked, and lessons unlock based on calendar days
- Completed lessons remain completed even after closing the browser

### Daily Lessons
- The app tracks when you first started
- Each real-world day that passes unlocks a new set of 4 lessons
- Maximum of 4 lessons per day prevents overwhelming learners

### Reset Progress
- Click the "Reset Progress" button at the bottom of the page
- Confirms before resetting to prevent accidental data loss
- Clears all completed lessons and resets to Day 1

## Browser Compatibility

This app works on all modern browsers:
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Troubleshooting

### Port already in use
If you see an error that port 5173 is already in use:
```bash
# Kill the process using the port (on Mac/Linux)
lsof -ti:5173 | xargs kill -9

# Or specify a different port
npm run dev -- --port 3000
```

### Progress not saving
- Make sure your browser allows localStorage
- Check that you're not in private/incognito mode
- Try a different browser if issues persist

### Lessons not appearing
- Check the browser console for errors (F12 > Console)
- Make sure all dependencies are installed (`npm install`)
- Try clearing localStorage and refreshing

## Future Enhancements

Potential features to add:
- Audio pronunciation for Russian words
- More lesson types (sentence building, listening comprehension)
- Streak tracking and achievements
- Review mode for previously completed lessons
- Backend integration for cross-device syncing
- More comprehensive Russian content

## License

This project is open source and available for educational purposes.

## Contributing

Feel free to fork this project and add your own lessons or features!

---

**Happy Learning! Удачи в изучении русского языка!** 🚀
