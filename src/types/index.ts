export interface Question {
  questionId: string;
  quizId: string;
  text: string;
  type: 'multiple-choice' | 'multi-select';
  options: string[];
  correctAnswers: number[];
  explanation?: string;
  timeLimitSeconds?: number;
  order: number;
  tags?: string[];
}

export interface Quiz {
  quizId: string;
  title: string;
  description: string;
  createdByUserId: string;
  createdAt: string;
  updatedAt: string;
  questions: Question[];
}

export interface UserAttempt {
  attemptId: string;
  quizId: string;
  userId: string;
  startTime: string;
  endTime?: string;
  score: number;
  answers: Record<string, number[]>;
  completed: boolean;
}

export interface User {
  userId: string;
  username: string;
  email: string;
  subscriptionTier: 'free' | 'basic' | 'premium';
}

export type AppView = 'home' | 'create' | 'quiz' | 'results';