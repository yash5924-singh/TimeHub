import { useState, useEffect } from "react";

function useAnalogClock() {
  const [time, setTime] = useState(() => new Date());

  const [clockStyle, setClockStyle] = useState("modern");

  const [showSeconds, setShowSeconds] = useState(true);

  const [is24Hour, setIs24Hour] = useState(false);

  // Update live time

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Get current time values

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  // Calculate rotation angles

  const hourRotation =
    (hours % 12) * 30 + minutes * 0.5 + seconds / 120;

  const minuteRotation =
    minutes * 6 + seconds * 0.1;

  const secondRotation = seconds * 6;

  return {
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
  };
}

export default useAnalogClock;