import { Quiz, UserAttempt, User } from '../types';

const STORAGE_KEYS = {
  QUIZZES: 'quizmaster_quizzes',
  ATTEMPTS: 'quizmaster_attempts',
  USER: 'quizmaster_user',
};

export const storage = {
  // Quizzes
  getQuizzes(): Quiz[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.QUIZZES);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveQuiz(quiz: Quiz): void {
    const quizzes = this.getQuizzes();
    const existingIndex = quizzes.findIndex(q => q.quizId === quiz.quizId);
    
    if (existingIndex >= 0) {
      quizzes[existingIndex] = quiz;
    } else {
      quizzes.push(quiz);
    }
    
    localStorage.setItem(STORAGE_KEYS.QUIZZES, JSON.stringify(quizzes));
  },

  getQuiz(quizId: string): Quiz | null {
    const quizzes = this.getQuizzes();
    return quizzes.find(q => q.quizId === quizId) || null;
  },

  // Attempts
  getAttempts(): UserAttempt[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ATTEMPTS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveAttempt(attempt: UserAttempt): void {
    const attempts = this.getAttempts();
    const existingIndex = attempts.findIndex(a => a.attemptId === attempt.attemptId);
    
    if (existingIndex >= 0) {
      attempts[existingIndex] = attempt;
    } else {
      attempts.push(attempt);
    }
    
    localStorage.setItem(STORAGE_KEYS.ATTEMPTS, JSON.stringify(attempts));
  },

  // User
  getUser(): User | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  saveUser(user: User): void {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },
};

export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};