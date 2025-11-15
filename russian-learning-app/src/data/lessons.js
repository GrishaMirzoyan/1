// Lesson data for Russian learning app
// Each day has 4 lessons with different types of exercises

export const lessonsData = [
  // Day 1
  {
    id: 1,
    day: 1,
    title: "Greetings & Basic Phrases",
    exercises: [
      {
        type: "multipleChoice",
        question: "How do you say 'Hello' in Russian?",
        russian: "Привет",
        options: ["Привет", "Пока", "Спасибо", "Да"],
        correctAnswer: "Привет",
        translation: "Hello"
      },
      {
        type: "fillInBlank",
        question: "Fill in the blank: '____ день' means 'Good day'",
        sentence: "___ день",
        correctAnswer: "Добрый",
        translation: "Good day",
        hint: "Starts with 'Д'"
      },
      {
        type: "multipleChoice",
        question: "What does 'Спасибо' mean?",
        russian: "Спасибо",
        options: ["Please", "Thank you", "Goodbye", "Hello"],
        correctAnswer: "Thank you",
        translation: "Thank you"
      },
      {
        type: "multipleChoice",
        question: "How do you say 'Goodbye' in Russian?",
        russian: "До свидания",
        options: ["Привет", "Спасибо", "До свидания", "Да"],
        correctAnswer: "До свидания",
        translation: "Goodbye"
      }
    ]
  },
  {
    id: 2,
    day: 1,
    title: "Numbers 1-5",
    exercises: [
      {
        type: "multipleChoice",
        question: "What is 'один' in English?",
        russian: "один",
        options: ["One", "Two", "Three", "Four"],
        correctAnswer: "One",
        translation: "One"
      },
      {
        type: "fillInBlank",
        question: "Fill in: '___' means 'two'",
        sentence: "___",
        correctAnswer: "два",
        translation: "Two",
        hint: "Starts with 'д'"
      },
      {
        type: "multipleChoice",
        question: "How do you say 'Three' in Russian?",
        russian: "три",
        options: ["один", "два", "три", "четыре"],
        correctAnswer: "три",
        translation: "Three"
      },
      {
        type: "multipleChoice",
        question: "What does 'пять' mean?",
        russian: "пять",
        options: ["Three", "Four", "Five", "Six"],
        correctAnswer: "Five",
        translation: "Five"
      }
    ]
  },
  {
    id: 3,
    day: 1,
    title: "Common Words",
    exercises: [
      {
        type: "multipleChoice",
        question: "What is 'Да' in English?",
        russian: "Да",
        options: ["No", "Yes", "Maybe", "Hello"],
        correctAnswer: "Yes",
        translation: "Yes"
      },
      {
        type: "multipleChoice",
        question: "How do you say 'No' in Russian?",
        russian: "Нет",
        options: ["Да", "Нет", "Может", "Привет"],
        correctAnswer: "Нет",
        translation: "No"
      },
      {
        type: "fillInBlank",
        question: "Fill in: '____' means 'please'",
        sentence: "___",
        correctAnswer: "Пожалуйста",
        translation: "Please",
        hint: "Starts with 'П'"
      },
      {
        type: "multipleChoice",
        question: "What does 'вода' mean?",
        russian: "вода",
        options: ["Food", "Water", "Milk", "Tea"],
        correctAnswer: "Water",
        translation: "Water"
      }
    ]
  },
  {
    id: 4,
    day: 1,
    title: "Family Words",
    exercises: [
      {
        type: "multipleChoice",
        question: "How do you say 'Mother' in Russian?",
        russian: "мама",
        options: ["папа", "мама", "сын", "дочь"],
        correctAnswer: "мама",
        translation: "Mother"
      },
      {
        type: "multipleChoice",
        question: "What does 'папа' mean?",
        russian: "папа",
        options: ["Mother", "Father", "Son", "Daughter"],
        correctAnswer: "Father",
        translation: "Father"
      },
      {
        type: "fillInBlank",
        question: "Fill in: '___' means 'son'",
        sentence: "___",
        correctAnswer: "сын",
        translation: "Son",
        hint: "Three letters, starts with 'с'"
      },
      {
        type: "multipleChoice",
        question: "How do you say 'Daughter' in Russian?",
        russian: "дочь",
        options: ["мама", "папа", "сын", "дочь"],
        correctAnswer: "дочь",
        translation: "Daughter"
      }
    ]
  },

  // Day 2
  {
    id: 5,
    day: 2,
    title: "Colors",
    exercises: [
      {
        type: "multipleChoice",
        question: "What is 'красный' in English?",
        russian: "красный",
        options: ["Blue", "Red", "Green", "Yellow"],
        correctAnswer: "Red",
        translation: "Red"
      },
      {
        type: "fillInBlank",
        question: "Fill in: '___' means 'blue'",
        sentence: "___",
        correctAnswer: "синий",
        translation: "Blue",
        hint: "Starts with 'с'"
      },
      {
        type: "multipleChoice",
        question: "How do you say 'Green' in Russian?",
        russian: "зелёный",
        options: ["красный", "синий", "зелёный", "жёлтый"],
        correctAnswer: "зелёный",
        translation: "Green"
      },
      {
        type: "multipleChoice",
        question: "What does 'белый' mean?",
        russian: "белый",
        options: ["Black", "White", "Gray", "Brown"],
        correctAnswer: "White",
        translation: "White"
      }
    ]
  },
  {
    id: 6,
    day: 2,
    title: "Food & Drinks",
    exercises: [
      {
        type: "multipleChoice",
        question: "What is 'хлеб' in English?",
        russian: "хлеб",
        options: ["Bread", "Milk", "Water", "Tea"],
        correctAnswer: "Bread",
        translation: "Bread"
      },
      {
        type: "multipleChoice",
        question: "How do you say 'Milk' in Russian?",
        russian: "молоко",
        options: ["вода", "чай", "молоко", "хлеб"],
        correctAnswer: "молоко",
        translation: "Milk"
      },
      {
        type: "fillInBlank",
        question: "Fill in: '___' means 'tea'",
        sentence: "___",
        correctAnswer: "чай",
        translation: "Tea",
        hint: "Three letters"
      },
      {
        type: "multipleChoice",
        question: "What does 'кофе' mean?",
        russian: "кофе",
        options: ["Tea", "Coffee", "Juice", "Milk"],
        correctAnswer: "Coffee",
        translation: "Coffee"
      }
    ]
  },
  {
    id: 7,
    day: 2,
    title: "Days of the Week",
    exercises: [
      {
        type: "multipleChoice",
        question: "What is 'понедельник' in English?",
        russian: "понедельник",
        options: ["Monday", "Tuesday", "Wednesday", "Thursday"],
        correctAnswer: "Monday",
        translation: "Monday"
      },
      {
        type: "fillInBlank",
        question: "Fill in: '___' means 'Tuesday'",
        sentence: "___",
        correctAnswer: "вторник",
        translation: "Tuesday",
        hint: "Starts with 'в'"
      },
      {
        type: "multipleChoice",
        question: "How do you say 'Saturday' in Russian?",
        russian: "суббота",
        options: ["пятница", "суббота", "воскресенье", "понедельник"],
        correctAnswer: "суббота",
        translation: "Saturday"
      },
      {
        type: "multipleChoice",
        question: "What does 'воскресенье' mean?",
        russian: "воскресенье",
        options: ["Saturday", "Sunday", "Friday", "Monday"],
        correctAnswer: "Sunday",
        translation: "Sunday"
      }
    ]
  },
  {
    id: 8,
    day: 2,
    title: "Common Verbs",
    exercises: [
      {
        type: "multipleChoice",
        question: "What is 'говорить' in English?",
        russian: "говорить",
        options: ["To speak", "To eat", "To drink", "To sleep"],
        correctAnswer: "To speak",
        translation: "To speak"
      },
      {
        type: "multipleChoice",
        question: "How do you say 'To eat' in Russian?",
        russian: "есть",
        options: ["пить", "есть", "спать", "читать"],
        correctAnswer: "есть",
        translation: "To eat"
      },
      {
        type: "fillInBlank",
        question: "Fill in: '___' means 'to read'",
        sentence: "___",
        correctAnswer: "читать",
        translation: "To read",
        hint: "Starts with 'ч'"
      },
      {
        type: "multipleChoice",
        question: "What does 'писать' mean?",
        russian: "писать",
        options: ["To read", "To write", "To speak", "To listen"],
        correctAnswer: "To write",
        translation: "To write"
      }
    ]
  },

  // Day 3
  {
    id: 9,
    day: 3,
    title: "Animals",
    exercises: [
      {
        type: "multipleChoice",
        question: "What is 'собака' in English?",
        russian: "собака",
        options: ["Cat", "Dog", "Bird", "Fish"],
        correctAnswer: "Dog",
        translation: "Dog"
      },
      {
        type: "fillInBlank",
        question: "Fill in: '___' means 'cat'",
        sentence: "___",
        correctAnswer: "кошка",
        translation: "Cat",
        hint: "Starts with 'к'"
      },
      {
        type: "multipleChoice",
        question: "How do you say 'Bird' in Russian?",
        russian: "птица",
        options: ["собака", "кошка", "птица", "рыба"],
        correctAnswer: "птица",
        translation: "Bird"
      },
      {
        type: "multipleChoice",
        question: "What does 'лошадь' mean?",
        russian: "лошадь",
        options: ["Cow", "Horse", "Sheep", "Pig"],
        correctAnswer: "Horse",
        translation: "Horse"
      }
    ]
  },
  {
    id: 10,
    day: 3,
    title: "Weather",
    exercises: [
      {
        type: "multipleChoice",
        question: "What is 'солнце' in English?",
        russian: "солнце",
        options: ["Moon", "Sun", "Rain", "Snow"],
        correctAnswer: "Sun",
        translation: "Sun"
      },
      {
        type: "multipleChoice",
        question: "How do you say 'Rain' in Russian?",
        russian: "дождь",
        options: ["снег", "дождь", "ветер", "облако"],
        correctAnswer: "дождь",
        translation: "Rain"
      },
      {
        type: "fillInBlank",
        question: "Fill in: '___' means 'snow'",
        sentence: "___",
        correctAnswer: "снег",
        translation: "Snow",
        hint: "Four letters, starts with 'с'"
      },
      {
        type: "multipleChoice",
        question: "What does 'холодно' mean?",
        russian: "холодно",
        options: ["Hot", "Cold", "Warm", "Cool"],
        correctAnswer: "Cold",
        translation: "Cold"
      }
    ]
  },
  {
    id: 11,
    day: 3,
    title: "House & Home",
    exercises: [
      {
        type: "multipleChoice",
        question: "What is 'дом' in English?",
        russian: "дом",
        options: ["House", "Room", "Door", "Window"],
        correctAnswer: "House",
        translation: "House"
      },
      {
        type: "fillInBlank",
        question: "Fill in: '___' means 'room'",
        sentence: "___",
        correctAnswer: "комната",
        translation: "Room",
        hint: "Starts with 'к'"
      },
      {
        type: "multipleChoice",
        question: "How do you say 'Window' in Russian?",
        russian: "окно",
        options: ["дверь", "окно", "стол", "стул"],
        correctAnswer: "окно",
        translation: "Window"
      },
      {
        type: "multipleChoice",
        question: "What does 'кухня' mean?",
        russian: "кухня",
        options: ["Bedroom", "Bathroom", "Kitchen", "Living room"],
        correctAnswer: "Kitchen",
        translation: "Kitchen"
      }
    ]
  },
  {
    id: 12,
    day: 3,
    title: "Time Expressions",
    exercises: [
      {
        type: "multipleChoice",
        question: "What is 'сегодня' in English?",
        russian: "сегодня",
        options: ["Yesterday", "Today", "Tomorrow", "Now"],
        correctAnswer: "Today",
        translation: "Today"
      },
      {
        type: "multipleChoice",
        question: "How do you say 'Tomorrow' in Russian?",
        russian: "завтра",
        options: ["вчера", "сегодня", "завтра", "сейчас"],
        correctAnswer: "завтра",
        translation: "Tomorrow"
      },
      {
        type: "fillInBlank",
        question: "Fill in: '___' means 'yesterday'",
        sentence: "___",
        correctAnswer: "вчера",
        translation: "Yesterday",
        hint: "Starts with 'в'"
      },
      {
        type: "multipleChoice",
        question: "What does 'утро' mean?",
        russian: "утро",
        options: ["Morning", "Afternoon", "Evening", "Night"],
        correctAnswer: "Morning",
        translation: "Morning"
      }
    ]
  },

  // Day 4
  {
    id: 13,
    day: 4,
    title: "Pronouns",
    exercises: [
      {
        type: "multipleChoice",
        question: "What is 'я' in English?",
        russian: "я",
        options: ["I", "You", "He", "She"],
        correctAnswer: "I",
        translation: "I"
      },
      {
        type: "fillInBlank",
        question: "Fill in: '___' means 'you' (singular, informal)",
        sentence: "___",
        correctAnswer: "ты",
        translation: "You",
        hint: "Two letters"
      },
      {
        type: "multipleChoice",
        question: "How do you say 'We' in Russian?",
        russian: "мы",
        options: ["я", "ты", "мы", "они"],
        correctAnswer: "мы",
        translation: "We"
      },
      {
        type: "multipleChoice",
        question: "What does 'они' mean?",
        russian: "они",
        options: ["I", "You", "We", "They"],
        correctAnswer: "They",
        translation: "They"
      }
    ]
  },
  {
    id: 14,
    day: 4,
    title: "Emotions & Feelings",
    exercises: [
      {
        type: "multipleChoice",
        question: "What is 'счастливый' in English?",
        russian: "счастливый",
        options: ["Happy", "Sad", "Angry", "Tired"],
        correctAnswer: "Happy",
        translation: "Happy"
      },
      {
        type: "multipleChoice",
        question: "How do you say 'Sad' in Russian?",
        russian: "грустный",
        options: ["счастливый", "грустный", "злой", "усталый"],
        correctAnswer: "грустный",
        translation: "Sad"
      },
      {
        type: "fillInBlank",
        question: "Fill in: '___' means 'tired'",
        sentence: "___",
        correctAnswer: "усталый",
        translation: "Tired",
        hint: "Starts with 'у'"
      },
      {
        type: "multipleChoice",
        question: "What does 'хороший' mean?",
        russian: "хороший",
        options: ["Bad", "Good", "Beautiful", "Ugly"],
        correctAnswer: "Good",
        translation: "Good"
      }
    ]
  },
  {
    id: 15,
    day: 4,
    title: "Body Parts",
    exercises: [
      {
        type: "multipleChoice",
        question: "What is 'голова' in English?",
        russian: "голова",
        options: ["Head", "Hand", "Foot", "Eye"],
        correctAnswer: "Head",
        translation: "Head"
      },
      {
        type: "fillInBlank",
        question: "Fill in: '___' means 'hand'",
        sentence: "___",
        correctAnswer: "рука",
        translation: "Hand",
        hint: "Four letters, starts with 'р'"
      },
      {
        type: "multipleChoice",
        question: "How do you say 'Eye' in Russian?",
        russian: "глаз",
        options: ["ухо", "нос", "глаз", "рот"],
        correctAnswer: "глаз",
        translation: "Eye"
      },
      {
        type: "multipleChoice",
        question: "What does 'сердце' mean?",
        russian: "сердце",
        options: ["Heart", "Lung", "Stomach", "Brain"],
        correctAnswer: "Heart",
        translation: "Heart"
      }
    ]
  },
  {
    id: 16,
    day: 4,
    title: "Places",
    exercises: [
      {
        type: "multipleChoice",
        question: "What is 'школа' in English?",
        russian: "школа",
        options: ["School", "Hospital", "Store", "Park"],
        correctAnswer: "School",
        translation: "School"
      },
      {
        type: "multipleChoice",
        question: "How do you say 'Store' in Russian?",
        russian: "магазин",
        options: ["школа", "больница", "магазин", "парк"],
        correctAnswer: "магазин",
        translation: "Store"
      },
      {
        type: "fillInBlank",
        question: "Fill in: '___' means 'park'",
        sentence: "___",
        correctAnswer: "парк",
        translation: "Park",
        hint: "Four letters"
      },
      {
        type: "multipleChoice",
        question: "What does 'библиотека' mean?",
        russian: "библиотека",
        options: ["Museum", "Library", "Theater", "Cinema"],
        correctAnswer: "Library",
        translation: "Library"
      }
    ]
  }
];

// Function to get lessons for a specific day
export const getLessonsForDay = (dayNumber) => {
  return lessonsData.filter(lesson => lesson.day === dayNumber);
};

// Function to get total number of days
export const getTotalDays = () => {
  const days = lessonsData.map(lesson => lesson.day);
  return Math.max(...days);
};
