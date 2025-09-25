import React from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Trophy, Clock, Target, Share2 } from 'lucide-react';
import { UserAttempt, Quiz } from '../types';

interface ResultsSummaryProps {
  attempt: UserAttempt;
  quiz: Quiz;
  onRetry: () => void;
  onShare: () => void;
  onHome: () => void;
}

export const ResultsSummary: React.FC<ResultsSummaryProps> = ({
  attempt,
  quiz,
  onRetry,
  onShare,
  onHome,
}) => {
  const totalQuestions = quiz.questions.length;
  const correctAnswers = Object.entries(attempt.answers).filter(([questionId, userAnswers]) => {
    const question = quiz.questions.find(q => q.questionId === questionId);
    if (!question) return false;
    
    return question.correctAnswers.length === userAnswers.length &&
           question.correctAnswers.every(correct => userAnswers.includes(correct));
  }).length;

  const percentage = Math.round((correctAnswers / totalQuestions) * 100);
  const duration = attempt.endTime 
    ? Math.round((new Date(attempt.endTime).getTime() - new Date(attempt.startTime).getTime()) / 1000)
    : 0;

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const getScoreColor = () => {
    if (percentage >= 80) return 'text-accent';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreMessage = () => {
    if (percentage >= 90) return 'Excellent! 🎉';
    if (percentage >= 80) return 'Great job! 👏';
    if (percentage >= 70) return 'Good work! 👍';
    if (percentage >= 60) return 'Not bad! 🙂';
    return 'Keep practicing! 💪';
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <Card variant="elevated" className="text-center">
        <div className="space-y-6">
          <div className="flex justify-center">
            <Trophy className="w-16 h-16 text-yellow-500" />
          </div>
          
          <div>
            <h1 className="text-3xl font-bold text-textPrimary mb-2">
              Quiz Complete!
            </h1>
            <p className="text-lg text-textSecondary">
              {quiz.title}
            </p>
          </div>

          <div className={`text-6xl font-bold ${getScoreColor()}`}>
            {percentage}%
          </div>

          <p className="text-xl text-textPrimary font-medium">
            {getScoreMessage()}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-t border-gray-200">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-textSecondary mb-1">
                <Target className="w-4 h-4" />
                <span className="text-sm">Score</span>
              </div>
              <div className="text-2xl font-semibold text-textPrimary">
                {correctAnswers}/{totalQuestions}
              </div>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-textSecondary mb-1">
                <Clock className="w-4 h-4" />
                <span className="text-sm">Time</span>
              </div>
              <div className="text-2xl font-semibold text-textPrimary">
                {formatDuration(duration)}
              </div>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-textSecondary mb-1">
                <Trophy className="w-4 h-4" />
                <span className="text-sm">Accuracy</span>
              </div>
              <div className="text-2xl font-semibold text-textPrimary">
                {percentage}%
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button variant="primary" onClick={onRetry} className="flex-1">
              Try Again
            </Button>
            <Button variant="outline" onClick={onShare} className="flex items-center gap-2">
              <Share2 className="w-4 h-4" />
              Share
            </Button>
            <Button variant="secondary" onClick={onHome}>
              Home
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};