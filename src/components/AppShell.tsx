import React from 'react';
import { Brain, Plus, Home } from 'lucide-react';
import { Button } from './ui/Button';
import { AppView } from '../types';

interface AppShellProps {
  children: React.ReactNode;
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  variant?: 'default' | 'minimal';
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  currentView,
  onNavigate,
  variant = 'default',
}) => {
  if (variant === 'minimal') {
    return (
      <div className="min-h-screen bg-bg">
        <div className="max-w-7xl mx-auto px-6">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      <header className="bg-surface border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Brain className="w-8 h-8 text-primary" />
              <h1 className="text-xl font-semibold text-textPrimary">
                QuizMaster Pro
              </h1>
            </div>
            
            <nav className="flex items-center gap-2">
              <Button
                variant={currentView === 'home' ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => onNavigate('home')}
                className="flex items-center gap-2"
              >
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Home</span>
              </Button>
              
              <Button
                variant={currentView === 'create' ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => onNavigate('create')}
                className="flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Create Quiz</span>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  );
};