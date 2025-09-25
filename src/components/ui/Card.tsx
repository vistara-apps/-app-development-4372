import React from 'react';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'elevated';
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className, 
  variant = 'default' 
}) => {
  return (
    <div 
      className={clsx(
        'card p-6',
        variant === 'elevated' && 'shadow-lg',
        className
      )}
    >
      {children}
    </div>
  );
};