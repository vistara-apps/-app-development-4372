import React, { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { HomePage } from './components/HomePage';
import { QuizCreator } from './components/QuizCreator';
import { QuizTaker } from './components/QuizTaker';
import { ResultsSummary } from './components/ResultsSummary';
import { Quiz, UserAttempt, AppView, User } from './types';
import { storage, generateId } from './utils/storage';

function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [currentAttempt, setCurrentAttempt] = useState<UserAttempt | null>(null);
  const [user, setUser] = useState<User | null>(null);

  // Initialize user and load data
  useEffect(() => {
    let currentUser = storage.getUser();
    if (!currentUser) {
      currentUser = {
        userId: generateId(),
        username: 'Demo User',
        email: 'demo@quizmaster.com',
        subscriptionTier: 'free',
      };
      storage.saveUser(currentUser);
    }
    setUser(currentUser);
    setQuizzes(storage.getQuizzes());
  }, []);

  // Handle URL-based quiz sharing
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const quizId = urlParams.get('quiz');
    
    if (quizId) {
      const quiz = storage.getQuiz(quizId);
      if (quiz) {
        setCurrentQuiz(quiz);
        setCurrentView('quiz');
        // Clean URL
        window.history.replaceState({}, '', window.location.pathname);
      }
    }
  }, []);

  const handleSaveQuiz = (quiz: Quiz) => {
    storage.saveQuiz(quiz);
    setQuizzes(storage.getQuizzes());
    setCurrentView('home');
    
    // Show success message
    alert(`Quiz "${quiz.title}" saved successfully!`);
  };

  const handlePlayQuiz = (quiz: Quiz) => {
    setCurrentQuiz(quiz);
    setCurrentView('quiz');
  };

  const handleCompleteQuiz = (attempt: UserAttempt) => {
    storage.saveAttempt(attempt);
    setCurrentAttempt(attempt);
    setCurrentView('results');
  };

  const handleShareQuiz = (quiz: Quiz) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?quiz=${quiz.quizId}`;
    
    if (navigator.share) {
      navigator.share({
        title: quiz.title,
        text: quiz.description || 'Check out this quiz!',
        url: shareUrl,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(shareUrl).then(() => {
        alert('Quiz link copied to clipboard!');
      }).catch(() => {
        prompt('Copy this link to share the quiz:', shareUrl);
      });
    }
  };

  const handleRetryQuiz = () => {
    if (currentQuiz) {
      setCurrentView('quiz');
      setCurrentAttempt(null);
    }
  };

  const handleNavigation = (view: AppView) => {
    setCurrentView(view);
    setCurrentQuiz(null);
    setCurrentAttempt(null);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return (
          <HomePage
            quizzes={quizzes}
            onCreateQuiz={() => setCurrentView('create')}
            onPlayQuiz={handlePlayQuiz}
            onShareQuiz={handleShareQuiz}
          />
        );
      
      case 'create':
        return (
          <QuizCreator
            onSave={handleSaveQuiz}
            onCancel={() => setCurrentView('home')}
          />
        );
      
      case 'quiz':
        return currentQuiz ? (
          <QuizTaker
            quiz={currentQuiz}
            onComplete={handleCompleteQuiz}
            onExit={() => setCurrentView('home')}
          />
        ) : null;
      
      case 'results':
        return currentQuiz && currentAttempt ? (
          <ResultsSummary
            attempt={currentAttempt}
            quiz={currentQuiz}
            onRetry={handleRetryQuiz}
            onShare={() => handleShareQuiz(currentQuiz)}
            onHome={() => setCurrentView('home')}
          />
        ) : null;
      
      default:
        return null;
    }
  };

  const getShellVariant = () => {
    return currentView === 'quiz' ? 'minimal' : 'default';
  };

  return (
    <AppShell
      currentView={currentView}
      onNavigate={handleNavigation}
      variant={getShellVariant()}
    >
      {renderContent()}
    </AppShell>
  );
}

export default App;