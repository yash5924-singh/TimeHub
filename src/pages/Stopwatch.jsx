
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  Flag,
} from "lucide-react";

import useStopwatch from "../hooks/useStopwatch";
import { formatStopwatchTime } from "../utils/timeUtils";

function Stopwatch() {

  // Get Stopwatch Data from Custom Hook

  const {
    elapsedTime,
    isRunning,
    laps,
    start,
    pause,
    reset,
    recordLap,
  } = useStopwatch();

  // Format Stopwatch Time

  const {
    hours,
    minutes,
    seconds,
    milliseconds,
  } = formatStopwatchTime(elapsedTime);

  // Format Lap Time

  function formatLapTime(time) {
    const {
      hours,
      minutes,
      seconds,
      milliseconds,
    } = formatStopwatchTime(time);

    return `${hours}:${minutes}:${seconds}.${milliseconds}`;
  }

  // Find Fastest Lap

  const fastestLap =
    laps.length > 1
      ? Math.min(...laps.map((lap) => lap.lapTime))
      : null;

  // Find Slowest Lap

  const slowestLap =
    laps.length > 1
      ? Math.max(...laps.map((lap) => lap.lapTime))
      : null;

  return (
    <div className="stopwatch-container">

      {/* Stopwatch Heading */}

      <div className="stopwatch-heading">
        <Timer size={30} />
        <h2>Stopwatch</h2>
      </div>

      {/* Stopwatch Display */}

      <div className="stopwatch-card">

        <div className="stopwatch-status">
          <span
            className={`status-dot ${
              isRunning ? "running" : ""
            }`}
          ></span>

          {isRunning
            ? "Running"
            : elapsedTime > 0
              ? "Paused"
              : "Ready"}
        </div>

        <h1 className="stopwatch-time">

          {hours}:{minutes}:{seconds}

          <span className="stopwatch-ms">
            .{milliseconds}
          </span>

        </h1>

        <p className="stopwatch-time-label">
          HOURS : MINUTES : SECONDS
        </p>

        {/* Stopwatch Buttons */}

        <div className="stopwatch-buttons">

          {!isRunning ? (
            <button
              className="start-btn"
              onClick={start}
            >
              <Play size={18} />

              {elapsedTime > 0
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
            className="lap-btn"
            onClick={recordLap}
            disabled={!isRunning}
          >
            <Flag size={18} />
            Lap
          </button>

          <button
            className="reset-btn"
            onClick={reset}
            disabled={!isRunning && elapsedTime === 0}
          >
            <RotateCcw size={18} />
            Reset
          </button>

        </div>

      </div>

      {/* Lap History */}

      <div className="lap-container">

        <div className="lap-heading">
          <h3>Lap History</h3>
          <span>{laps.length} Laps</span>
        </div>

        {laps.length === 0 ? (
          <p className="empty-lap">
            No laps recorded yet.
          </p>
        ) : (
          <div className="lap-table-wrapper">

            <table className="lap-table">

              <thead>
                <tr>
                  <th>Lap</th>
                  <th>Lap Time</th>
                  <th>Total Time</th>
                </tr>
              </thead>

              <tbody>

                {[...laps].reverse().map((lap) => {

                  const isFastest =
                    lap.lapTime === fastestLap &&
                    fastestLap !== slowestLap;

                  const isSlowest =
                    lap.lapTime === slowestLap &&
                    fastestLap !== slowestLap;

                  return (
                    <tr
                      key={lap.id}
                      className={
                        isFastest
                          ? "fastest-lap"
                          : isSlowest
                            ? "slowest-lap"
                            : ""
                      }
                    >

                      <td>

                        Lap {String(lap.id).padStart(2, "0")}

                        {isFastest && (
                          <span className="lap-badge">
                            Fastest
                          </span>
                        )}

                        {isSlowest && (
                          <span className="lap-badge">
                            Slowest
                          </span>
                        )}

                      </td>

                      <td>
                        {formatLapTime(lap.lapTime)}
                      </td>

                      <td>
                        {formatLapTime(lap.totalTime)}
                      </td>

                    </tr>
                  );
                })}

              </tbody>

            </table>

          </div>
        )}

      </div>

    </div>
  );
}

export default Stopwatch;
