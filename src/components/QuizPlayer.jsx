import React, { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, Clock, CheckCircle } from 'lucide-react';
import { getQuizById } from '../utils/storage';
import TimerDisplay from './TimerDisplay';

function QuizPlayer({ quizId, onComplete, onBack }) {
  const [quiz, setQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [startTime] = useState(new Date());
  const [questionStartTime, setQuestionStartTime] = useState(new Date());

  useEffect(() => {
    const quizData = getQuizById(quizId);
    if (quizData) {
      setQuiz(quizData);
      setTimeRemaining(quizData.questions[0]?.timeLimitSeconds || 30);
      setQuestionStartTime(new Date());
    }
  }, [quizId]);

  const currentQuestion = quiz?.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === (quiz?.questions.length - 1);

  const moveToNextQuestion = useCallback(() => {
    if (isLastQuestion) {
      // Quiz complete
      const endTime = new Date();
      const attempt = {
        attemptId: `attempt_${Date.now()}`,
        quizId: quiz.quizId,
        quiz: quiz,
        startTime: startTime.toISOString(),
        endTime: endTime.toISOString(),
        answers,
        score: calculateScore()
      };
      onComplete(attempt);
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
      const nextQuestion = quiz.questions[currentQuestionIndex + 1];
      setTimeRemaining(nextQuestion.timeLimitSeconds);
      setQuestionStartTime(new Date());
    }
  }, [isLastQuestion, quiz, answers, startTime, onComplete, currentQuestionIndex]);

  const calculateScore = () => {
    let correct = 0;
    let total = 0;
    
    quiz.questions.forEach(question => {
      total++;
      const userAnswer = answers[question.questionId];
      if (!userAnswer) return;
      
      if (question.type === 'multiple-choice') {
        if (userAnswer.length === 1 && userAnswer[0] === question.correctAnswers[0]) {
          correct++;
        }
      } else {
        // Multi-select: check if arrays are equal
        const sortedUser = [...userAnswer].sort();
        const sortedCorrect = [...question.correctAnswers].sort();
        if (sortedUser.length === sortedCorrect.length && 
            sortedUser.every((val, index) => val === sortedCorrect[index])) {
          correct++;
        }
      }
    });
    
    return Math.round((correct / total) * 100);
  };

  const handleAnswerSelect = (optionIndex) => {
    if (!currentQuestion) return;
    
    setAnswers(prev => {
      if (currentQuestion.type === 'multiple-choice') {
        return {
          ...prev,
          [currentQuestion.questionId]: [optionIndex]
        };
      } else {
        const currentAnswers = prev[currentQuestion.questionId] || [];
        const isSelected = currentAnswers.includes(optionIndex);
        
        return {
          ...prev,
          [currentQuestion.questionId]: isSelected
            ? currentAnswers.filter(i => i !== optionIndex)
            : [...currentAnswers, optionIndex]
        };
      }
    });
  };

  const handleTimeUp = () => {
    moveToNextQuestion();
  };

  const handleNext = () => {
    moveToNextQuestion();
  };

  if (!quiz) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Quiz not found</h2>
          <button onClick={onBack} className="btn-primary">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Loading...</h2>
        </div>
      </div>
    );
  }

  const userAnswer = answers[currentQuestion.questionId] || [];
  const hasAnswer = userAnswer.length > 0;

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-4xl mx-auto px-6 py-xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-xl">
          <div className="flex items-center gap-md">
            <button onClick={onBack} className="btn-secondary">
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-3xl font-semibold">{quiz.title}</h1>
              <p className="text-textSecondary">
                Question {currentQuestionIndex + 1} of {quiz.questions.length}
              </p>
            </div>
          </div>
          
          <TimerDisplay
            timeRemaining={timeRemaining}
            totalTime={currentQuestion.timeLimitSeconds}
            onTimeUp={handleTimeUp}
          />
        </div>

        {/* Progress Bar */}
        <div className="mb-xl">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestionIndex + 1) / quiz.questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <div className="card mb-lg animate-slide-up">
          <div className="flex items-start gap-md mb-lg">
            <span className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm">
              {currentQuestionIndex + 1}
            </span>
            <div className="flex-1">
              <h2 className="text-2xl font-semibold mb-4">{currentQuestion.text}</h2>
              
              <div className="flex items-center gap-md text-sm text-textSecondary mb-lg">
                <span className="flex items-center gap-1">
                  <Clock size={16} />
                  {currentQuestion.timeLimitSeconds} seconds
                </span>
                <span>
                  {currentQuestion.type === 'multiple-choice' ? 'Single Answer' : 'Multiple Answers'}
                </span>
              </div>
            </div>
          </div>

          {/* Options */}
          <div className="space-y-sm">
            {currentQuestion.options.map((option, index) => {
              const isSelected = userAnswer.includes(index);
              
              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full p-4 text-left border-2 rounded-lg transition-all ${
                    isSelected
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-md">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      isSelected ? 'border-primary bg-primary' : 'border-gray-300'
                    }`}>
                      {isSelected && <CheckCircle size={12} className="text-white" />}
                    </div>
                    <span className="font-medium">{option}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center">
          <div className="text-sm text-textSecondary">
            {hasAnswer ? (
              currentQuestion.type === 'multiple-choice' 
                ? 'Answer selected' 
                : `${userAnswer.length} answer${userAnswer.length === 1 ? '' : 's'} selected`
            ) : (
              'Select your answer'
            )}
          </div>
          
          <button
            onClick={handleNext}
            disabled={!hasAnswer}
            className={`px-8 py-3 rounded-lg font-medium transition-colors ${
              hasAnswer
                ? 'bg-primary text-white hover:bg-primary/90'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default QuizPlayer;