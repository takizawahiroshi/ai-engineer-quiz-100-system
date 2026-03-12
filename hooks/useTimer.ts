import { useState, useEffect, useRef, useCallback } from 'react';

interface TimerResult {
  timeLeft: number;
  isTimeUp: boolean;
  formattedTime: string;
  startTimer: () => void;
}

const useTimer = (durationInSeconds: number): TimerResult => {
  const [timeLeft, setTimeLeft] = useState(durationInSeconds);
  const timerId = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimer = () => {
    if (timerId.current) {
      clearInterval(timerId.current);
      timerId.current = null;
    }
  };

  const startTimer = useCallback(() => {
    clearTimer();
    setTimeLeft(durationInSeconds);
    timerId.current = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime <= 1) {
          clearTimer();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
  }, [durationInSeconds]);

  useEffect(() => {
    return () => clearTimer();
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  
  const isTimeUp = timeLeft === 0;

  return { timeLeft, isTimeUp, formattedTime, startTimer };
};

export default useTimer;