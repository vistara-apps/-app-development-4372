import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input, TextArea } from './ui/Input';
import { Plus, Trash2, Clock, Save } from 'lucide-react';
import { Quiz, Question } from '../types';
import { generateId } from '../utils/storage';
import { clsx } from 'clsx';

interface QuizCreatorProps {
  onSave: (quiz: Quiz) => void;
  onCancel: () => void;
}

interface QuestionForm {
  text: string;
  type: 'multiple-choice' | 'multi-select';
  options: string[];
  correctAnswers: number[];
  explanation: string;
  timeLimitSeconds: number;
}

export const QuizCreator: React.FC<QuizCreatorProps> = ({ onSave, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState<QuestionForm[]>([
    {
      text: '',
      type: 'multiple-choice',
      options: ['', '', '', ''],
      correctAnswers: [],
      explanation: '',
      timeLimitSeconds: 30,
    }
  ]);

  const addQuestion = () => {
    setQuestions([...questions, {
      text: '',
      type: 'multiple-choice',
      options: ['', '', '', ''],
      correctAnswers: [],
      explanation: '',
      timeLimitSeconds: 30,
    }]);
  };

  const removeQuestion = (index: number) => {
    if (questions.length > 1) {
      setQuestions(questions.filter((_, i) => i !== index));
    }
  };

  const updateQuestion = (index: number, updates: Partial<QuestionForm>) => {
    const updated = [...questions];
    updated[index] = { ...updated[index], ...updates };
    setQuestions(updated);
  };

  const updateOption = (questionIndex: number, optionIndex: number, value: string) => {
    const updated = [...questions];
    updated[questionIndex].options[optionIndex] = value;
    setQuestions(updated);
  };

  const toggleCorrectAnswer = (questionIndex: number, optionIndex: number) => {
    const updated = [...questions];
    const question = updated[questionIndex];
    
    if (question.type === 'multiple-choice') {
      question.correctAnswers = [optionIndex];
    } else {
      const currentIndex = question.correctAnswers.indexOf(optionIndex);
      if (currentIndex > -1) {
        question.correctAnswers.splice(currentIndex, 1);
      } else {
        question.correctAnswers.push(optionIndex);
      }
    }
    
    setQuestions(updated);
  };

  const handleSave = () => {
    if (!title.trim()) {
      alert('Please enter a quiz title');
      return;
    }

    const invalidQuestions = questions.filter(q => 
      !q.text.trim() || 
      q.options.some(opt => !opt.trim()) || 
      q.correctAnswers.length === 0
    );

    if (invalidQuestions.length > 0) {
      alert('Please complete all questions with text, options, and correct answers');
      return;
    }

    const quiz: Quiz = {
      quizId: generateId(),
      title: title.trim(),
      description: description.trim(),
      createdByUserId: 'user1', // Mock user
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      questions: questions.map((q, index): Question => ({
        questionId: generateId(),
        quizId: '', // Will be set after quiz creation
        text: q.text.trim(),
        type: q.type,
        options: q.options.map(opt => opt.trim()),
        correctAnswers: q.correctAnswers,
        explanation: q.explanation.trim() || undefined,
        timeLimitSeconds: q.timeLimitSeconds > 0 ? q.timeLimitSeconds : undefined,
        order: index,
      }))
    };

    // Set quizId for all questions
    quiz.questions.forEach(q => q.quizId = quiz.quizId);

    onSave(quiz);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <div className="space-y-4">
          <h1 className="text-2xl font-bold text-textPrimary">Create New Quiz</h1>
          
          <Input
            label="Quiz Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter quiz title..."
            required
          />
          
          <TextArea
            label="Description (Optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your quiz..."
            rows={3}
          />
        </div>
      </Card>

      {questions.map((question, questionIndex) => (
        <Card key={questionIndex}>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-textPrimary">
                Question {questionIndex + 1}
              </h3>
              {questions.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeQuestion(questionIndex)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>

            <TextArea
              label="Question Text"
              value={question.text}
              onChange={(e) => updateQuestion(questionIndex, { text: e.target.value })}
              placeholder="Enter your question..."
              rows={2}
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-1">
                  Question Type
                </label>
                <select
                  value={question.type}
                  onChange={(e) => updateQuestion(questionIndex, { 
                    type: e.target.value as 'multiple-choice' | 'multi-select',
                    correctAnswers: [] // Reset correct answers when type changes
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                >
                  <option value="multiple-choice">Multiple Choice</option>
                  <option value="multi-select">Multi-Select</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-textPrimary mb-1">
                  <Clock className="w-4 h-4 inline mr-1" />
                  Time Limit (seconds)
                </label>
                <Input
                  type="number"
                  value={question.timeLimitSeconds}
                  onChange={(e) => updateQuestion(questionIndex, { 
                    timeLimitSeconds: Math.max(0, parseInt(e.target.value) || 0) 
                  })}
                  min="0"
                  placeholder="30"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-textPrimary mb-2">
                Answer Options
                {question.type === 'multi-select' && (
                  <span className="text-textSecondary ml-1">(Check all correct answers)</span>
                )}
              </label>
              <div className="space-y-2">
                {question.options.map((option, optionIndex) => (
                  <div key={optionIndex} className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => toggleCorrectAnswer(questionIndex, optionIndex)}
                      className={clsx(
                        'w-5 h-5 rounded border-2 flex items-center justify-center transition-colors',
                        question.type === 'multiple-choice' ? 'rounded-full' : 'rounded-sm',
                        question.correctAnswers.includes(optionIndex)
                          ? 'border-accent bg-accent'
                          : 'border-gray-300 hover:border-gray-400'
                      )}
                    >
                      {question.correctAnswers.includes(optionIndex) && (
                        <div className="w-2 h-2 bg-surface rounded-full" />
                      )}
                    </button>
                    <Input
                      value={option}
                      onChange={(e) => updateOption(questionIndex, optionIndex, e.target.value)}
                      placeholder={`Option ${optionIndex + 1}`}
                      className="flex-1"
                      required
                    />
                  </div>
                ))}
              </div>
            </div>

            <TextArea
              label="Explanation (Optional)"
              value={question.explanation}
              onChange={(e) => updateQuestion(questionIndex, { explanation: e.target.value })}
              placeholder="Explain the correct answer..."
              rows={2}
            />
          </div>
        </Card>
      ))}

      <div className="flex flex-col sm:flex-row gap-3">
        <Button variant="outline" onClick={addQuestion} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Question
        </Button>
        
        <div className="flex gap-3 sm:ml-auto">
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave} className="flex items-center gap-2">
            <Save className="w-4 h-4" />
            Save Quiz
          </Button>
        </div>
      </div>
    </div>
  );
};