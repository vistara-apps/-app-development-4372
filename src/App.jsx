import React, { useState, useEffect } from 'react';
import { Plus, Play, Share2, Clock, Trophy } from 'lucide-react';
import QuizCreator from './components/QuizCreator';
import QuizPlayer from './components/QuizPlayer';
import QuizResults from './components/QuizResults';
import { getStoredQuizzes, generateQuizId } from './utils/storage';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedQuizId, setSelectedQuizId] = useState(null);
  const [quizzes, setQuizzes] = useState([]);
  const [currentAttempt, setCurrentAttempt] = useState(null);

  useEffect(() => {
    setQuizzes(getStoredQuizzes());
  }, []);

  const handleCreateQuiz = () => {
    setCurrentView('create');
  };

  const handlePlayQuiz = (quizId) => {
    setSelectedQuizId(quizId);
    setCurrentView('play');
  };

  const handleQuizComplete = (attempt) => {
    setCurrentAttempt(attempt);
    setCurrentView('results');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedQuizId(null);
    setCurrentAttempt(null);
    setQuizzes(getStoredQuizzes()); // Refresh quiz list
  };

  const handleShareQuiz = (quizId) => {
    const shareUrl = `${window.location.origin}?quiz=${quizId}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      alert('Quiz link copied to clipboard!');
    });
  };

  // Check for shared quiz in URL
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const sharedQuizId = urlParams.get('quiz');
    if (sharedQuizId) {
      const quiz = getStoredQuizzes().find(q => q.quizId === sharedQuizId);
      if (quiz) {
        handlePlayQuiz(sharedQuizId);
      }
    }
  }, []);

  if (currentView === 'create') {
    return <QuizCreator onBack={handleBackToHome} />;
  }

  if (currentView === 'play') {
    return (
      <QuizPlayer
        quizId={selectedQuizId}
        onComplete={handleQuizComplete}
        onBack={handleBackToHome}
      />
    );
  }

  if (currentView === 'results') {
    return (
      <QuizResults
        attempt={currentAttempt}
        onBack={handleBackToHome}
        onPlayAgain={() => handlePlayQuiz(currentAttempt.quizId)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-7xl mx-auto px-6 py-xl">
        {/* Header */}
        <div className="text-center mb-xl">
          <h1 className="text-5xl font-bold text-textPrimary mb-4">
            QuizMaster Pro
          </h1>
          <p className="text-xl text-textSecondary max-w-2xl mx-auto">
            Build, share, and conquer quizzes with intelligent scoring and dynamic progression.
          </p>
        </div>

        {/* Create Quiz Button */}
        <div className="text-center mb-xl">
          <button
            onClick={handleCreateQuiz}
            className="btn-primary inline-flex items-center gap-2 text-lg px-8 py-4"
          >
            <Plus size={24} />
            Create New Quiz
          </button>
        </div>

        {/* Quiz List */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold mb-lg">Your Quizzes</h2>
          
          {quizzes.length === 0 ? (
            <div className="card text-center py-xl">
              <Trophy size={48} className="mx-auto text-textSecondary mb-4" />
              <h3 className="text-xl font-semibold mb-2">No quizzes yet</h3>
              <p className="text-textSecondary">
                Create your first quiz to get started!
              </p>
            </div>
          ) : (
            <div className="grid gap-lg md:grid-cols-2">
              {quizzes.map((quiz) => (
                <div key={quiz.quizId} className="card animate-fade-in">
                  <div className="flex justify-between items-start mb-md">
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{quiz.title}</h3>
                      <p className="text-textSecondary line-clamp-2">
                        {quiz.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-md text-sm text-textSecondary mb-lg">
                    <span className="flex items-center gap-1">
                      <Clock size={16} />
                      {quiz.questions.length} questions
                    </span>
                    <span>
                      Created {new Date(quiz.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="flex gap-sm">
                    <button
                      onClick={() => handlePlayQuiz(quiz.quizId)}
                      className="btn-primary flex items-center gap-2 flex-1"
                    >
                      <Play size={16} />
                      Play Quiz
                    </button>
                    <button
                      onClick={() => handleShareQuiz(quiz.quizId)}
                      className="btn-outline flex items-center gap-2"
                    >
                      <Share2 size={16} />
                      Share
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;