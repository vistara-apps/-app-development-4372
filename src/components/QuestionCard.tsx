import React from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Question } from '../types';
import { clsx } from 'clsx';

interface QuestionCardProps {
  question: Question;
  selectedAnswers: number[];
  onAnswerSelect: (answerIndex: number) => void;
  showExplanation?: boolean;
  variant?: 'multiple-choice' | 'multi-select';
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedAnswers,
  onAnswerSelect,
  showExplanation = false,
}) => {
  const isMultiSelect = question.type === 'multi-select';

  const handleOptionClick = (index: number) => {
    if (isMultiSelect) {
      onAnswerSelect(index);
    } else {
      onAnswerSelect(index);
    }
  };

  return (
    <Card className="space-y-6 animate-slide-up">
      <div>
        <h2 className="text-xl font-semibold text-textPrimary mb-2">
          {question.text}
        </h2>
        {isMultiSelect && (
          <p className="text-sm text-textSecondary">
            Select all that apply
          </p>
        )}
      </div>

      <div className="space-y-3">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswers.includes(index);
          const isCorrect = showExplanation && question.correctAnswers.includes(index);
          const isWrong = showExplanation && isSelected && !question.correctAnswers.includes(index);

          return (
            <button
              key={index}
              onClick={() => handleOptionClick(index)}
              disabled={showExplanation}
              className={clsx(
                'w-full text-left p-4 rounded-md border-2 transition-all duration-150',
                'hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20',
                !showExplanation && !isSelected && 'border-gray-200 bg-surface hover:border-gray-300',
                !showExplanation && isSelected && 'border-primary bg-blue-50',
                showExplanation && isCorrect && 'border-accent bg-green-50',
                showExplanation && isWrong && 'border-red-400 bg-red-50',
                showExplanation && !isSelected && !isCorrect && 'border-gray-200 bg-gray-50',
                showExplanation && 'cursor-default'
              )}
            >
              <div className="flex items-center gap-3">
                <div className={clsx(
                  'w-5 h-5 rounded border-2 flex items-center justify-center',
                  isMultiSelect ? 'rounded-sm' : 'rounded-full',
                  !showExplanation && !isSelected && 'border-gray-300',
                  !showExplanation && isSelected && 'border-primary bg-primary',
                  showExplanation && isCorrect && 'border-accent bg-accent',
                  showExplanation && isWrong && 'border-red-400 bg-red-400',
                  showExplanation && !isSelected && !isCorrect && 'border-gray-300'
                )}>
                  {isSelected && !showExplanation && (
                    <div className="w-2 h-2 bg-surface rounded-full" />
                  )}
                  {showExplanation && (isCorrect || isWrong) && (
                    <div className="w-2 h-2 bg-surface rounded-full" />
                  )}
                </div>
                <span className="text-textPrimary">{option}</span>
              </div>
            </button>
          );
        })}
      </div>

      {showExplanation && question.explanation && (
        <div className="bg-blue-50 p-4 rounded-md border border-blue-200">
          <h4 className="font-medium text-blue-900 mb-2">Explanation</h4>
          <p className="text-blue-800">{question.explanation}</p>
        </div>
      )}
    </Card>
  );
};