import React from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Plus, Play, Clock, Users, Share2 } from 'lucide-react';
import { Quiz } from '../types';

interface HomePageProps {
  quizzes: Quiz[];
  onCreateQuiz: () => void;
  onPlayQuiz: (quiz: Quiz) => void;
  onShareQuiz: (quiz: Quiz) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  quizzes,
  onCreateQuiz,
  onPlayQuiz,
  onShareQuiz,
}) => {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12">
        <h1 className="text-5xl font-bold text-textPrimary mb-4">
          QuizMaster Pro
        </h1>
        <p className="text-xl text-textSecondary mb-8 max-w-2xl mx-auto">
          Build, share, and conquer quizzes with intelligent scoring and dynamic progression.
        </p>
        <Button
          variant="primary"
          size="lg"
          onClick={onCreateQuiz}
          className="flex items-center gap-2 mx-auto"
        >
          <Plus className="w-5 h-5" />
          Create Your First Quiz
        </Button>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="text-center p-6">
          <Plus className="w-8 h-8 text-primary mx-auto mb-3" />
          <h3 className="font-semibold text-textPrimary mb-2">Easy Creation</h3>
          <p className="text-sm text-textSecondary">
            Intuitive question management with multiple choice and multi-select options
          </p>
        </Card>

        <Card className="text-center p-6">
          <Clock className="w-8 h-8 text-accent mx-auto mb-3" />
          <h3 className="font-semibold text-textPrimary mb-2">Timed Questions</h3>
          <p className="text-sm text-textSecondary">
            Set time limits and create challenging, engaging quiz experiences
          </p>
        </Card>

        <Card className="text-center p-6">
          <Users className="w-8 h-8 text-blue-500 mx-auto mb-3" />
          <h3 className="font-semibary text-textPrimary mb-2">Smart Scoring</h3>
          <p className="text-sm text-textSecondary">
            Automated score calculation with detailed results and explanations
          </p>
        </Card>

        <Card className="text-center p-6">
          <Share2 className="w-8 h-8 text-purple-500 mx-auto mb-3" />
          <h3 className="font-semibold text-textPrimary mb-2">Easy Sharing</h3>
          <p className="text-sm text-textSecondary">
            Share quizzes instantly with unique links for wide reach
          </p>
        </Card>
      </div>

      {/* Quizzes Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-textPrimary">Your Quizzes</h2>
          <Button variant="outline" onClick={onCreateQuiz} className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Quiz
          </Button>
        </div>

        {quizzes.length === 0 ? (
          <Card className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Plus className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-textPrimary mb-2">
              No quizzes yet
            </h3>
            <p className="text-textSecondary mb-4">
              Create your first quiz to get started with QuizMaster Pro
            </p>
            <Button variant="primary" onClick={onCreateQuiz}>
              Create Quiz
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes.map((quiz) => (
              <Card key={quiz.quizId} className="hover:shadow-lg transition-shadow">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-textPrimary text-lg mb-2">
                      {quiz.title}
                    </h3>
                    {quiz.description && (
                      <p className="text-textSecondary text-sm line-clamp-2">
                        {quiz.description}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-textSecondary">
                    <span>{quiz.questions.length} questions</span>
                    <span>•</span>
                    <span>{new Date(quiz.createdAt).toLocaleDateString()}</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => onPlayQuiz(quiz)}
                      className="flex items-center gap-2 flex-1"
                    >
                      <Play className="w-4 h-4" />
                      Play
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onShareQuiz(quiz)}
                      className="flex items-center gap-2"
                    >
                      <Share2 className="w-4 h-4" />
                      Share
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};