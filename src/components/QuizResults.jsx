import React from 'react';
import { ArrowLeft, Trophy, RefreshCw, CheckCircle, XCircle } from 'lucide-react';

function QuizResults({ attempt, onBack, onPlayAgain }) {
  if (!attempt) return null;

  const { quiz, answers, score, startTime, endTime } = attempt;
  const totalTime = Math.round((new Date(endTime) - new Date(startTime)) / 1000);
  const minutes = Math.floor(totalTime / 60);
  const seconds = totalTime % 60;

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreMessage = (score) => {
    if (score >= 90) return 'Excellent work! 🎉';
    if (score >= 80) return 'Great job! 👏';
    if (score >= 70) return 'Good effort! 👍';
    if (score >= 60) return 'Not bad! 🙂';
    return 'Keep practicing! 💪';
  };

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-4xl mx-auto px-6 py-xl">
        {/* Header */}
        <div className="flex items-center gap-md mb-xl">
          <button onClick={onBack} className="btn-secondary">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-4xl font-semibold">Quiz Results</h1>
        </div>

        {/* Score Summary */}
        <div className="card mb-lg text-center">
          <div className="mb-lg">
            <Trophy size={64} className={`mx-auto mb-4 ${getScoreColor(score)}`} />
            <h2 className="text-6xl font-bold mb-2 ${getScoreColor(score)}">{score}%</h2>
            <p className="text-xl text-textSecondary mb-4">{getScoreMessage(score)}</p>
            
            <div className="flex justify-center gap-xl text-center">
              <div>
                <div className="text-2xl font-bold text-textPrimary">
                  {quiz.questions.filter(q => {
                    const userAnswer = answers[q.questionId] || [];
                    if (q.type === 'multiple-choice') {
                      return userAnswer.length === 1 && userAnswer[0] === q.correctAnswers[0];
                    } else {
                      const sortedUser = [...userAnswer].sort();
                      const sortedCorrect = [...q.correctAnswers].sort();
                      return sortedUser.length === sortedCorrect.length && 
                             sortedUser.every((val, index) => val === sortedCorrect[index]);
                    }
                  }).length}
                </div>
                <div className="text-textSecondary">Correct</div>
              </div>
              
              <div>
                <div className="text-2xl font-bold text-textPrimary">{quiz.questions.length}</div>
                <div className="text-textSecondary">Total</div>
              </div>
              
              <div>
                <div className="text-2xl font-bold text-textPrimary">
                  {minutes}:{seconds.toString().padStart(2, '0')}
                </div>
                <div className="text-textSecondary">Time</div>
              </div>
            </div>
          </div>

          <div className="flex gap-md justify-center">
            <button onClick={onPlayAgain} className="btn-primary flex items-center gap-2">
              <RefreshCw size={16} />
              Play Again
            </button>
            <button onClick={onBack} className="btn-secondary">
              Back to Home
            </button>
          </div>
        </div>

        {/* Question Review */}
        <div className="card">
          <h3 className="text-2xl font-semibold mb-lg">Question Review</h3>
          
          <div className="space-y-lg">
            {quiz.questions.map((question, index) => {
              const userAnswer = answers[question.questionId] || [];
              
              let isCorrect = false;
              if (question.type === 'multiple-choice') {
                isCorrect = userAnswer.length === 1 && userAnswer[0] === question.correctAnswers[0];
              } else {
                const sortedUser = [...userAnswer].sort();
                const sortedCorrect = [...question.correctAnswers].sort();
                isCorrect = sortedUser.length === sortedCorrect.length && 
                           sortedUser.every((val, idx) => val === sortedCorrect[idx]);
              }

              return (
                <div key={question.questionId} className="border-l-4 pl-4 py-2" 
                     style={{ borderColor: isCorrect ? '#10B981' : '#EF4444' }}>
                  <div className="flex items-start gap-md mb-md">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      isCorrect ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                    }`}>
                      {isCorrect ? <CheckCircle size={16} /> : <XCircle size={16} />}
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="font-semibold mb-2">
                        Question {index + 1}: {question.text}
                      </h4>
                      
                      <div className="space-y-sm">
                        {question.options.map((option, optIndex) => {
                          const isUserChoice = userAnswer.includes(optIndex);
                          const isCorrectChoice = question.correctAnswers.includes(optIndex);
                          
                          let className = 'p-2 rounded border ';
                          if (isCorrectChoice) {
                            className += 'border-green-300 bg-green-50 text-green-700';
                          } else if (isUserChoice) {
                            className += 'border-red-300 bg-red-50 text-red-700';
                          } else {
                            className += 'border-gray-200 bg-gray-50 text-gray-600';
                          }
                          
                          return (
                            <div key={optIndex} className={className}>
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{option}</span>
                                {isCorrectChoice && <CheckCircle size={16} className="text-green-600" />}
                                {isUserChoice && !isCorrectChoice && <XCircle size={16} className="text-red-600" />}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {question.explanation && (
                        <div className="mt-md p-3 bg-blue-50 border border-blue-200 rounded">
                          <p className="text-sm text-blue-800">
                            <strong>Explanation:</strong> {question.explanation}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default QuizResults;