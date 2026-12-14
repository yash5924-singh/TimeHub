import { useState, useEffect, useRef } from "react";

function useStopwatch() {
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  const startTimeRef = useRef(0);
  const pausedTimeRef = useRef(0);

  // 1. Update Stopwatch Time

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setElapsedTime(
        performance.now() - startTimeRef.current
      );
    }, 10);

    return () => clearInterval(interval);
  }, [isRunning]);

  // 2. Start and Resume Stopwatch

  function start() {
    if (isRunning) return;

    startTimeRef.current =
      performance.now() - pausedTimeRef.current;

    setIsRunning(true);
  }

  // 3. Pause Stopwatch

  function pause() {
    if (!isRunning) return;

    const currentElapsedTime =
      performance.now() - startTimeRef.current;

    pausedTimeRef.current = currentElapsedTime;

    setElapsedTime(currentElapsedTime);
    setIsRunning(false);
  }

  // 4. Reset Stopwatch

  function reset() {
    setIsRunning(false);
    setElapsedTime(0);
    setLaps([]);

    startTimeRef.current = 0;
    pausedTimeRef.current = 0;
  }

  // 5. Record Lap

  function recordLap() {
    if (!isRunning) return;

    const totalTime =
      performance.now() - startTimeRef.current;

    setLaps((prev) => {
      const previousTotalTime =
        prev.length > 0
          ? prev[prev.length - 1].totalTime
          : 0;

      const newLap = {
        id: prev.length + 1,
        lapTime: totalTime - previousTotalTime,
        totalTime: totalTime,
      };

      return [...prev, newLap];
    });
  }

  return {
    elapsedTime,
    isRunning,
    laps,
    start,
    pause,
    reset,
    recordLap,
  };
}

export default useStopwatch;