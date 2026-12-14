import { useEffect, useState } from "react";
import { Sunrise, Sun, Sunset, Moon } from "lucide-react";

function DigitalClock() {

  const [time, setTime] = useState(new Date());

  const [is24Hour, setIs24Hour] = useState(false);
//   const [showSeconds, setShowSeconds] = useState(true);
  const [showDate, setShowDate] = useState(true);


  useEffect(() => {

    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);

  }, []);

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const ampm = hours >= 12 ? "PM" : "AM";

  const formattedHours = String(
    is24Hour ? hours : hours % 12 || 12
  ).padStart(2, "0");

  const formattedMinutes = String(minutes).padStart(2, "0");

  const formattedSeconds = String(seconds).padStart(2, "0");

  // Format date

  const formattedDate = time.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Dynamic greeting

  function getGreeting() {

    if (hours >= 5 && hours < 12) {
      return "Good Morning!";
    } else if (hours >= 12 && hours < 17) {
      return "Good Afternoon!";
    } else if (hours >= 17 && hours < 21) {
      return "Good Evening!";
    } else {
      return "Good Night!";
    }

  }

  // Dynamic greeting icon

  function getGreetingIcon() {

    if (hours >= 5 && hours < 12) {
      return <Sunrise />;
    } else if (hours >= 12 && hours < 17) {
      return <Sun />;
    } else if (hours >= 17 && hours < 21) {
      return <Sunset />;
    } else {
      return <Moon />;
    }

  }

  return (
    <div className="clock-container">

      <h2>Digital Clock</h2>
      <div className="greeting">
        {getGreetingIcon()}
        <h3>{getGreeting()}</h3>
      </div>

      <h1 className="clock-time">

        {formattedHours}:{formattedMinutes}:{formattedSeconds}

        {/* {showSeconds && `:${formattedSeconds}`} */}

        {!is24Hour && (
          <span className="ampm"> {ampm}</span>
        )}

      </h1>

      {showDate && <p>{formattedDate}</p>}

      <div className="format-buttons">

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


      <div className="clock-settings">

        {/* <label>
          <input
            type="checkbox"
            checked={showSeconds}
            onChange={(e) => setShowSeconds(e.target.checked)}
          />
          Show Seconds
        </label> */}

        <label>
          <input
            type="checkbox"
            checked={showDate}
            onChange={(e) => setShowDate(e.target.checked)}
          />
          Show Date
        </label>

      </div>

    </div>
  );
}

export default DigitalClock;