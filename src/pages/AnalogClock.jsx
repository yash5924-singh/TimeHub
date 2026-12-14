
import { Clock } from "lucide-react";

import useAnalogClock from "../hooks/useAnalogClock";

import { formatAnalogTime } from "../utils/timeUtils";

function AnalogClock() {

  const {
    time,
    clockStyle,
    setClockStyle,
    showSeconds,
    setShowSeconds,
    is24Hour,
    setIs24Hour,
    hourRotation,
    minuteRotation,
    secondRotation,
  } = useAnalogClock();

  // Generate clock numbers

  const numbers = Array.from(
    { length: 12 },
    (_, index) => index + 1
  );

  // Generate clock markings

  const markings = Array.from(
    { length: 60 },
    (_, index) => index
  );

  // Available clock designs

  const styles = [
    "classic",
    "modern",
    "minimal",
  ];

  // Format current date

  const formattedDate = time.toLocaleDateString(
    "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <div className="analog-container">

      {/* Heading */}

      <div className="analog-heading">
        <Clock size={30} />
        <h2>Analog Clock</h2>
      </div>

      {/* Clock Card */}

      <div className="analog-card">

        {/* Clock Face */}

        <div
          className={`analog-clock ${clockStyle}`}
          role="img"
          aria-label={formatAnalogTime(
            time,
            is24Hour,
            showSeconds
          )}
        >

          {/* Clock Markings */}

          {markings.map((mark) => (
            <div
              key={mark}
              className={`clock-mark ${
                mark % 5 === 0
                  ? "major-mark"
                  : "minor-mark"
              }`}
              style={{
                transform: `rotate(${mark * 6}deg)`,
              }}
            >
              <span></span>
            </div>
          ))}

          {/* Clock Numbers */}

          {numbers.map((number) => {

            const angle =
              (number * Math.PI) / 6;

            const x =
              50 + 37 * Math.sin(angle);

            const y =
              50 - 37 * Math.cos(angle);

            return (
              <span
                key={number}
                className={`analog-number ${
                  number % 3 === 0
                    ? "main-number"
                    : ""
                }`}
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                }}
              >
                {number}
              </span>
            );
          })}

          {/* Hour Hand */}

          <div
            className="clock-hand hour-hand"
            style={{
              transform: `rotate(${hourRotation}deg)`,
            }}
          ></div>

          {/* Minute Hand */}

          <div
            className="clock-hand minute-hand"
            style={{
              transform: `rotate(${minuteRotation}deg)`,
            }}
          ></div>

          {/* Second Hand */}

          {showSeconds && (
            <div
              className="clock-hand second-hand"
              style={{
                transform: `rotate(${secondRotation}deg)`,
              }}
            ></div>
          )}

          {/* Center Dot */}

          <div className="clock-center"></div>

        </div>

        {/* Digital Time */}

        <h1 className="analog-digital-time">
          {formatAnalogTime(
            time,
            is24Hour,
            showSeconds
          )}
        </h1>

        {/* Current Date */}

        <p className="analog-date">
          {formattedDate}
        </p>

      </div>

      {/* Customization Settings */}

      <div className="analog-settings">

        <h3>Customize Clock</h3>

        {/* Clock Designs */}

        <div className="analog-setting-group">

          <p>Clock Design</p>

          <div className="analog-style-buttons">

            {styles.map((style) => (
              <button
                key={style}
                className={
                  clockStyle === style
                    ? "active"
                    : ""
                }
                onClick={() => setClockStyle(style)}
              >
                {style.charAt(0).toUpperCase() +
                  style.slice(1)}
              </button>
            ))}

          </div>

        </div>

        {/* Digital Time Format */}

        <div className="analog-setting-group">

          <p>Digital Time Format</p>

          <div className="analog-style-buttons">

            <button
              className={!is24Hour ? "active" : ""}
              onClick={() => setIs24Hour(false)}
            >
              12 Hour
            </button>

            <button
              className={is24Hour ? "active" : ""}
              onClick={() => setIs24Hour(true)}
            >
              24 Hour
            </button>

          </div>

        </div>

        {/* Show Seconds */}

        <label className="analog-checkbox">

          <input
            type="checkbox"
            checked={showSeconds}
            onChange={(e) =>
              setShowSeconds(e.target.checked)
            }
          />

          Show Seconds

        </label>

      </div>

    </div>
  );
}

export default AnalogClock;
