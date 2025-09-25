import React, { useState } from 'react';
import { ArrowLeft, Plus, Trash2, Clock, Save } from 'lucide-react';
import { saveQuiz, generateQuizId } from '../utils/storage';

function QuizCreator({ onBack }) {
  const [quiz, setQuiz] = useState({
    title: '',
    description: '',
    questions: []
  });

  const [currentQuestion, setCurrentQuestion] = useState({
    text: '',
    type: 'multiple-choice',
    options: ['', ''],
    correctAnswers: [0],
    explanation: '',
    timeLimitSeconds: 30,
    tags: []
  });

  const addOption = () => {
    setCurrentQuestion(prev => ({
      ...prev,
      options: [...prev.options, '']
    }));
  };

  const removeOption = (index) => {
    if (currentQuestion.options.length <= 2) return;
    
    setCurrentQuestion(prev => ({
      ...prev,
      options: prev.options.filter((_, i) => i !== index),
      correctAnswers: prev.correctAnswers.filter(i => i !== index).map(i => i > index ? i - 1 : i)
    }));
  };

  const updateOption = (index, value) => {
    setCurrentQuestion(prev => ({
      ...prev,
      options: prev.options.map((opt, i) => i === index ? value : opt)
    }));
  };

  const toggleCorrectAnswer = (index) => {
    setCurrentQuestion(prev => {
      if (prev.type === 'multiple-choice') {
        return { ...prev, correctAnswers: [index] };
      } else {
        const isSelected = prev.correctAnswers.includes(index);
        return {
          ...prev,
          correctAnswers: isSelected 
            ? prev.correctAnswers.filter(i => i !== index)
            : [...prev.correctAnswers, index]
        };
      }
    });
  };

  const addQuestion = () => {
    if (!currentQuestion.text.trim() || currentQuestion.options.some(opt => !opt.trim())) {
      alert('Please fill in all question fields and options.');
      return;
    }

    const question = {
      ...currentQuestion,
      questionId: `q_${Date.now()}`,
      order: quiz.questions.length
    };

    setQuiz(prev => ({
      ...prev,
      questions: [...prev.questions, question]
    }));

    // Reset form
    setCurrentQuestion({
      text: '',
      type: 'multiple-choice',
      options: ['', ''],
      correctAnswers: [0],
      explanation: '',
      timeLimitSeconds: 30,
      tags: []
    });
  };

  const removeQuestion = (index) => {
    setQuiz(prev => ({
      ...prev,
      questions: prev.questions.filter((_, i) => i !== index)
    }));
  };

  const saveQuizHandler = () => {
    if (!quiz.title.trim() || quiz.questions.length === 0) {
      alert('Please add a title and at least one question.');
      return;
    }

    const quizData = {
      ...quiz,
      quizId: generateQuizId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    saveQuiz(quizData);
    alert('Quiz saved successfully!');
    onBack();
  };

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-4xl mx-auto px-6 py-xl">
        {/* Header */}
        <div className="flex items-center gap-md mb-xl">
          <button onClick={onBack} className="btn-secondary">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-4xl font-semibold">Create Quiz</h1>
        </div>

        {/* Quiz Info */}
        <div className="card mb-lg">
          <h2 className="text-2xl font-semibold mb-md">Quiz Information</h2>
          <div className="space-y-md">
            <div>
              <label className="block text-sm font-medium mb-2">Quiz Title</label>
              <input
                type="text"
                value={quiz.title}
                onChange={(e) => setQuiz(prev => ({ ...prev, title: e.target.value }))}
                className="input"
                placeholder="Enter quiz title..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={quiz.description}
                onChange={(e) => setQuiz(prev => ({ ...prev, description: e.target.value }))}
                className="input h-24 resize-none"
                placeholder="Enter quiz description..."
              />
            </div>
          </div>
        </div>

        {/* Question Form */}
        <div className="card mb-lg">
          <h2 className="text-2xl font-semibold mb-md">Add Question</h2>
          
          <div className="space-y-md">
            <div>
              <label className="block text-sm font-medium mb-2">Question Text</label>
              <textarea
                value={currentQuestion.text}
                onChange={(e) => setCurrentQuestion(prev => ({ ...prev, text: e.target.value }))}
                className="input h-20 resize-none"
                placeholder="Enter your question..."
              />
            </div>

            <div className="grid md:grid-cols-2 gap-md">
              <div>
                <label className="block text-sm font-medium mb-2">Question Type</label>
                <select
                  value={currentQuestion.type}
                  onChange={(e) => setCurrentQuestion(prev => ({ 
                    ...prev, 
                    type: e.target.value,
                    correctAnswers: e.target.value === 'multiple-choice' ? [0] : []
                  }))}
                  className="input"
                >
                  <option value="multiple-choice">Multiple Choice</option>
                  <option value="multi-select">Multi-Select</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Time Limit (seconds)</label>
                <input
                  type="number"
                  min="10"
                  max="300"
                  value={currentQuestion.timeLimitSeconds}
                  onChange={(e) => setCurrentQuestion(prev => ({ 
                    ...prev, 
                    timeLimitSeconds: parseInt(e.target.value) || 30
                  }))}
                  className="input"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Answer Options</label>
              <div className="space-y-sm">
                {currentQuestion.options.map((option, index) => (
                  <div key={index} className="flex items-center gap-sm">
                    <input
                      type={currentQuestion.type === 'multiple-choice' ? 'radio' : 'checkbox'}
                      name="correctAnswer"
                      checked={currentQuestion.correctAnswers.includes(index)}
                      onChange={() => toggleCorrectAnswer(index)}
                      className="w-4 h-4"
                    />
                    <input
                      type="text"
                      value={option}
                      onChange={(e) => updateOption(index, e.target.value)}
                      className="input flex-1"
                      placeholder={`Option ${index + 1}...`}
                    />
                    {currentQuestion.options.length > 2 && (
                      <button
                        onClick={() => removeOption(index)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-md"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
              
              <button
                onClick={addOption}
                className="btn-outline mt-sm flex items-center gap-2"
              >
                <Plus size={16} />
                Add Option
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Explanation (Optional)</label>
              <textarea
                value={currentQuestion.explanation}
                onChange={(e) => setCurrentQuestion(prev => ({ ...prev, explanation: e.target.value }))}
                className="input h-16 resize-none"
                placeholder="Explain the correct answer..."
              />
            </div>

            <button
              onClick={addQuestion}
              className="btn-primary flex items-center gap-2"
            >
              <Plus size={16} />
              Add Question
            </button>
          </div>
        </div>

        {/* Questions List */}
        {quiz.questions.length > 0 && (
          <div className="card mb-lg">
            <h2 className="text-2xl font-semibold mb-md">Questions ({quiz.questions.length})</h2>
            <div className="space-y-sm">
              {quiz.questions.map((question, index) => (
                <div key={question.questionId} className="flex items-center gap-md p-md bg-bg rounded-md">
                  <span className="text-sm font-medium min-w-8">{index + 1}.</span>
                  <div className="flex-1">
                    <p className="font-medium">{question.text}</p>
                    <div className="flex items-center gap-md text-sm text-textSecondary mt-1">
                      <span>{question.type}</span>
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {question.timeLimitSeconds}s
                      </span>
                      <span>{question.options.length} options</span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeQuestion(index)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-md"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Save Button */}
        <div className="text-center">
          <button
            onClick={saveQuizHandler}
            className="btn-primary flex items-center gap-2 text-lg px-8 py-4"
          >
            <Save size={20} />
            Save Quiz
          </button>
        </div>
      </div>
    </div>
  );
}

export default QuizCreator;