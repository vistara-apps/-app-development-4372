import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

function TimerDisplay({ timeRemaining, totalTime, onTimeUp }) {
  const [currentTime, setCurrentTime] = useState(timeRemaining);

  useEffect(() => {
    setCurrentTime(timeRemaining);
  }, [timeRemaining]);

  useEffect(() => {
    if (currentTime <= 0) {
      onTimeUp();
      return;
    }

    const timer = setInterval(() => {
      setCurrentTime(prev => {
        if (prev <= 1) {
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentTime, onTimeUp]);

  const percentage = (currentTime / totalTime) * 100;
  const isLowTime = currentTime <= 10;

  return (
    <div className="flex items-center gap-md">
      <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
        isLowTime ? 'bg-red-100 text-red-700' : 'bg-primary/10 text-primary'
      }`}>
        <Clock size={20} />
        <span className="font-semibold text-lg">
          {Math.floor(currentTime / 60)}:{(currentTime % 60).toString().padStart(2, '0')}
        </span>
      </div>
      
      <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-1000 ${
            isLowTime ? 'bg-red-500' : 'bg-primary'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default TimerDisplay;