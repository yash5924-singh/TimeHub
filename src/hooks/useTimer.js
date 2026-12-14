
import { useState, useEffect, useRef } from "react";

function useTimer() {
  const [totalTime, setTotalTime] = useState(0);
  const [remainingTime, setRemainingTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const endTimeRef = useRef(0);

  // 1. Countdown Timer

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      const timeLeft = Math.max(
        0,
        endTimeRef.current - Date.now()
      );

      setRemainingTime(timeLeft);

      if (timeLeft === 0) {
        setIsRunning(false);
        setIsCompleted(true);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isRunning]);

  // 2. Set Timer Duration

  function setTimer(hours, minutes, seconds) {
    const duration =
      (Number(hours) * 3600 +
        Number(minutes) * 60 +
        Number(seconds)) * 1000;

    setTotalTime(duration);
    setRemainingTime(duration);
    setIsRunning(false);
    setIsCompleted(false);
  }

  // 3. Start and Resume Timer

  function start() {
    if (remainingTime <= 0 || isRunning) return;

    endTimeRef.current = Date.now() + remainingTime;

    setIsCompleted(false);
    setIsRunning(true);
  }

  // 4. Pause Timer

  function pause() {
    if (!isRunning) return;

    const timeLeft = Math.max(
      0,
      endTimeRef.current - Date.now()
    );

    setRemainingTime(timeLeft);
    setIsRunning(false);

    if (timeLeft === 0) {
      setIsCompleted(true);
    }
  }

  // 5. Reset Timer

  function reset() {
    setIsRunning(false);
    setRemainingTime(totalTime);
    setIsCompleted(false);

    endTimeRef.current = 0;
  }

  // 6. Close Completion Popup

  function closePopup() {
    setIsCompleted(false);
  }

  // 7. Calculate Progress

  const progress =
    totalTime > 0
      ? (remainingTime / totalTime) * 100
      : 0;

  return {
    totalTime,
    remainingTime,
    isRunning,
    isCompleted,
    progress,
    setTimer,
    start,
    pause,
    reset,
    closePopup,
  };
}

export default useTimer;
