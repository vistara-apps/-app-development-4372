import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

interface TimerDisplayProps {
  timeLimit: number;
  onTimeUp: () => void;
  paused?: boolean;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({
  timeLimit,
  onTimeUp,
  paused = false,
}) => {
  const [timeLeft, setTimeLeft] = useState(timeLimit);

  useEffect(() => {
    setTimeLeft(timeLimit);
  }, [timeLimit]);

  useEffect(() => {
    if (paused || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, paused, onTimeUp]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const isUrgent = timeLeft <= 10;

  return (
    <div className={`flex items-center gap-2 px-3 py-2 rounded-md font-medium ${
      isUrgent 
        ? 'bg-red-100 text-red-700 animate-pulse' 
        : 'bg-blue-100 text-blue-700'
    }`}>
      <Clock className="w-4 h-4" />
      <span>{formatTime(timeLeft)}</span>
    </div>
  );
};