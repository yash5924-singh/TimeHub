
import { useState, useEffect, useRef } from "react";

import {
  Hourglass,
  Play,
  Pause,
  RotateCcw,
  BellRing,
} from "lucide-react";

import useTimer from "../hooks/useTimer";
import { formatTimerTime } from "../utils/timeUtils";

function Timer() {
  // Input States

  const [hours, setHours] = useState("0");
  const [minutes, setMinutes] = useState("5");
  const [seconds, setSeconds] = useState("0");
  const [error, setError] = useState("");
  const [audioError, setAudioError] = useState("");

  const audioRef = useRef(null);

  // Custom Hook

  const {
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
  } = useTimer();

  // Preset Timers

  const presets = [1, 5, 10, 15, 30];

  // 1. Set Custom Timer

  function handleSetTimer(e) {
    e.preventDefault();

    const h = Number(hours);
    const m = Number(minutes);
    const s = Number(seconds);

    if (
      ![h, m, s].every(Number.isInteger) ||
      h < 0 ||
      h > 99 ||
      m < 0 ||
      m > 59 ||
      s < 0 ||
      s > 59
    ) {
      setError("Please enter a valid time");
      return;
    }

    if (h === 0 && m === 0 && s === 0) {
      setError("Timer duration must be greater than zero");
      return;
    }

    setError("");
    setTimer(h, m, s);
  }

  // 2. Select Preset Timer

  function handlePreset(value) {
    setHours("0");
    setMinutes(String(value));
    setSeconds("0");

    setError("");

    setTimer(0, value, 0);
  }

  // 3. Format Remaining Time

  const formattedTime = formatTimerTime(remainingTime);

  // 4. Circular Progress Bar

  const radius = 110;

  const circumference = 2 * Math.PI * radius;

  const strokeDashoffset =
    circumference - (progress / 100) * circumference;

  // 5. Play Timer Completion Sound

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    let cancelled = false;

    if (isCompleted) {
      audio.currentTime = 0;

      audio.play().catch(() => {
        if (!cancelled) {
          setAudioError("Click Play Sound to hear the timer.");
        }
      });
    } else {
      audio.pause();
      audio.currentTime = 0;
    }

    return () => {
      cancelled = true;
      audio.pause();
    };
  }, [isCompleted]);

  // 6. Manually Play Sound

  async function playSound() {
    try {
      await audioRef.current?.play();
      setAudioError("");
    } catch {
      setAudioError("Unable to play timer sound");
    }
  }

  // 7. Stop Completion Sound

  function handleClosePopup() {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    setAudioError("");
    closePopup();
  }

  return (
    <div className="timer-container">

      {/* Timer Audio */}

      <audio
        ref={audioRef}
        src="/sounds/alarm.mp3"
        preload="auto"
        loop
      />

      {/* Timer Heading */}

      <div className="timer-heading">
        <Hourglass size={30} />
        <h2>Countdown Timer</h2>
      </div>

      {/* Timer Input Form */}

      <form
        className="timer-form"
        onSubmit={handleSetTimer}
      >
        <h3>Set Timer</h3>

        <div className="timer-inputs">

          <div className="timer-input-group">
            <label htmlFor="timerHours">Hours</label>

            <input
              id="timerHours"
              type="number"
              min="0"
              max="99"
              value={hours}
              disabled={isRunning}
              onChange={(e) => setHours(e.target.value)}
            />
          </div>

          <div className="timer-input-group">
            <label htmlFor="timerMinutes">Minutes</label>

            <input
              id="timerMinutes"
              type="number"
              min="0"
              max="59"
              value={minutes}
              disabled={isRunning}
              onChange={(e) => setMinutes(e.target.value)}
            />
          </div>

          <div className="timer-input-group">
            <label htmlFor="timerSeconds">Seconds</label>

            <input
              id="timerSeconds"
              type="number"
              min="0"
              max="59"
              value={seconds}
              disabled={isRunning}
              onChange={(e) => setSeconds(e.target.value)}
            />
          </div>

        </div>

        {error && (
          <p className="timer-error">{error}</p>
        )}

        <button
          type="submit"
          className="set-timer-btn"
          disabled={isRunning}
        >
          Set Timer
        </button>

      </form>

      {/* Quick Presets */}

      <div className="timer-presets">

        <h3>Quick Presets</h3>

        <div className="preset-buttons">

          {presets.map((value) => (
            <button
              key={value}
              disabled={isRunning}
              onClick={() => handlePreset(value)}
              className={
                totalTime === value * 60000
                  ? "active-preset"
                  : ""
              }
            >
              {value} Min
            </button>
          ))}

        </div>

      </div>

      {/* Timer Display */}

      <div className="timer-card">

        <div className="timer-circle">

          <svg viewBox="0 0 250 250">

            {/* Background Circle */}

            <circle
              cx="125"
              cy="125"
              r={radius}
              className="timer-track"
            />

            {/* Progress Circle */}

            <circle
              cx="125"
              cy="125"
              r={radius}
              className="timer-progress"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              transform="rotate(-90 125 125)"
            />

          </svg>

          {/* Time Inside Circle */}

          <div className="timer-display">

            <p className="timer-status">
              {isRunning
                ? "Running"
                : remainingTime === 0 && totalTime > 0
                  ? "Completed"
                  : remainingTime > 0 &&
                      remainingTime < totalTime
                    ? "Paused"
                    : "Ready"}
            </p>

            <h1>
              {formattedTime.hours}:
              {formattedTime.minutes}:
              {formattedTime.seconds}
            </h1>

            <p>Time Remaining</p>

          </div>

        </div>

        {/* Timer Controls */}

        <div className="timer-buttons">

          {!isRunning ? (
            <button
              className="start-btn"
              onClick={start}
              disabled={remainingTime === 0}
            >
              <Play size={18} />

              {remainingTime < totalTime &&
              remainingTime > 0
                ? "Resume"
                : "Start"}
            </button>
          ) : (
            <button
              className="pause-btn"
              onClick={pause}
            >
              <Pause size={18} />
              Pause
            </button>
          )}

          <button
            className="reset-btn"
            onClick={reset}
            disabled={totalTime === 0}
          >
            <RotateCcw size={18} />
            Reset
          </button>

        </div>

      </div>

      {/* Timer Completion Popup */}

      {isCompleted && (
        <div className="alarm-overlay">

          <div
            className="ringing-popup"
            role="dialog"
            aria-modal="true"
            aria-label="Timer completed"
          >

            <BellRing
              size={50}
              className="ringing-icon"
            />

            <h2>Time's Up!</h2>

            <h1>00:00:00</h1>

            <p>Your countdown timer is completed.</p>

            {audioError && (
              <>
                <p className="alarm-error">
                  {audioError}
                </p>

                <button
                  className="add-alarm-btn"
                  onClick={playSound}
                >
                  Play Sound
                </button>
              </>
            )}

            <div className="ringing-buttons">

              <button
                className="stop-alarm-btn"
                onClick={handleClosePopup}
              >
                Stop Timer
              </button>

              <button
                className="snooze-alarm-btn"
                onClick={() => {
                  handleClosePopup();
                  reset();
                }}
              >
                Reset Timer
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default Timer;
