// Local storage utility functions for quiz data

export const generateQuizId = () => {
  return `quiz_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const saveQuiz = (quiz) => {
  const quizzes = getStoredQuizzes();
  const updatedQuizzes = [...quizzes, quiz];
  localStorage.setItem('quizmaster_quizzes', JSON.stringify(updatedQuizzes));
};

export const getStoredQuizzes = () => {
  try {
    const stored = localStorage.getItem('quizmaster_quizzes');
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading quizzes:', error);
    return [];
  }
};

export const getQuizById = (quizId) => {
  const quizzes = getStoredQuizzes();
  return quizzes.find(quiz => quiz.quizId === quizId);
};

export const deleteQuiz = (quizId) => {
  const quizzes = getStoredQuizzes();
  const updatedQuizzes = quizzes.filter(quiz => quiz.quizId !== quizId);
  localStorage.setItem('quizmaster_quizzes', JSON.stringify(updatedQuizzes));
};

export const updateQuiz = (updatedQuiz) => {
  const quizzes = getStoredQuizzes();
  const index = quizzes.findIndex(quiz => quiz.quizId === updatedQuiz.quizId);
  
  if (index !== -1) {
    quizzes[index] = { ...updatedQuiz, updatedAt: new Date().toISOString() };
    localStorage.setItem('quizmaster_quizzes', JSON.stringify(quizzes));
  }
};

// Sample quiz data for demonstration
export const createSampleQuiz = () => {
  const sampleQuiz = {
    quizId: generateQuizId(),
    title: "JavaScript Fundamentals",
    description: "Test your knowledge of basic JavaScript concepts",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    questions: [
      {
        questionId: "q_1",
        text: "What is the correct way to declare a variable in JavaScript?",
        type: "multiple-choice",
        options: [
          "var myVariable;",
          "variable myVariable;",
          "declare myVariable;",
          "v myVariable;"
        ],
        correctAnswers: [0],
        explanation: "The 'var' keyword is used to declare variables in JavaScript.",
        timeLimitSeconds: 30,
        order: 0,
        tags: ["variables", "syntax"]
      },
      {
        questionId: "q_2",
        text: "Which of the following are valid JavaScript data types?",
        type: "multi-select",
        options: [
          "String",
          "Number",
          "Boolean",
          "Integer",
          "Float"
        ],
        correctAnswers: [0, 1, 2],
        explanation: "JavaScript has String, Number, and Boolean as primitive data types. Integer and Float are not distinct types in JavaScript.",
        timeLimitSeconds: 45,
        order: 1,
        tags: ["data-types", "fundamentals"]
      }
    ]
  };
  
  saveQuiz(sampleQuiz);
  return sampleQuiz;
};