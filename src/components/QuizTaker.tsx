import React, { useState, useEffect, useCallback } from 'react';
import { QuestionCard } from './QuestionCard';
import { TimerDisplay } from './ui/TimerDisplay';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Quiz, UserAttempt } from '../types';
import { generateId } from '../utils/storage';

interface QuizTakerProps {
  quiz: Quiz;
  onComplete: (attempt: UserAttempt) => void;
  onExit: () => void;
}

export const QuizTaker: React.FC<QuizTakerProps> = ({ quiz, onComplete, onExit }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number[]>>({});
  const [startTime] = useState(new Date().toISOString());
  const [showExplanation, setShowExplanation] = useState(false);

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1;
  const currentAnswers = answers[currentQuestion.questionId] || [];

  const handleAnswerSelect = (answerIndex: number) => {
    if (showExplanation) return;

    const questionId = currentQuestion.questionId;
    const isMultiSelect = currentQuestion.type === 'multi-select';
    
    let newAnswers: number[];
    
    if (isMultiSelect) {
      const current = answers[questionId] || [];
      if (current.includes(answerIndex)) {
        newAnswers = current.filter(a => a !== answerIndex);
      } else {
        newAnswers = [...current, answerIndex];
      }
    } else {
      newAnswers = [answerIndex];
    }
    
    setAnswers(prev => ({
      ...prev,
      [questionId]: newAnswers
    }));
  };

  const handleNext = () => {
    if (currentQuestion.explanation && !showExplanation) {
      setShowExplanation(true);
      return;
    }

    if (isLastQuestion) {
      handleComplete();
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
      setShowExplanation(false);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      setShowExplanation(false);
    }
  };

  const handleTimeUp = useCallback(() => {
    // Auto-advance to next question or complete quiz
    if (isLastQuestion) {
      handleComplete();
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
      setShowExplanation(false);
    }
  }, [isLastQuestion]);

  const handleComplete = () => {
    const attempt: UserAttempt = {
      attemptId: generateId(),
      quizId: quiz.quizId,
      userId: 'user1', // Mock user
      startTime,
      endTime: new Date().toISOString(),
      score: calculateScore(),
      answers,
      completed: true,
    };
    
    onComplete(attempt);
  };

  const calculateScore = () => {
    let correct = 0;
    quiz.questions.forEach(question => {
      const userAnswers = answers[question.questionId] || [];
      const isCorrect = question.correctAnswers.length === userAnswers.length &&
                       question.correctAnswers.every(correct => userAnswers.includes(correct));
      if (isCorrect) correct++;
    });
    
    return Math.round((correct / quiz.questions.length) * 100);
  };

  const hasAnswered = currentAnswers.length > 0;
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-textPrimary">{quiz.title}</h1>
            <p className="text-textSecondary">
              Question {currentQuestionIndex + 1} of {quiz.questions.length}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            {currentQuestion.timeLimitSeconds && (
              <TimerDisplay
                timeLimit={currentQuestion.timeLimitSeconds}
                onTimeUp={handleTimeUp}
                paused={showExplanation}
              />
            )}
            <Button variant="ghost" onClick={onExit}>
              Exit Quiz
            </Button>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </Card>

      {/* Question */}
      <QuestionCard
        question={currentQuestion}
        selectedAnswers={currentAnswers}
        onAnswerSelect={handleAnswerSelect}
        showExplanation={showExplanation}
      />

      {/* Navigation */}
      <Card>
        <div className="flex justify-between items-center">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous
          </Button>

          <div className="text-center">
            <p className="text-sm text-textSecondary">
              {hasAnswered ? 'Answer selected' : 'Select an answer to continue'}
            </p>
          </div>

          <Button
            variant="primary"
            onClick={handleNext}
            disabled={!hasAnswered}
            className="flex items-center gap-2"
          >
            {showExplanation ? (
              isLastQuestion ? 'Complete Quiz' : 'Next Question'
            ) : currentQuestion.explanation ? (
              'Show Explanation'
            ) : isLastQuestion ? (
              'Complete Quiz'
            ) : (
              'Next Question'
            )}
            {!showExplanation && !isLastQuestion && <ArrowRight className="w-4 h-4" />}
          </Button>
        </div>
      </Card>
    </div>
  );
};