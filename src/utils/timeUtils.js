// Get Current Time in HH:MM Format

export function getCurrentTime(now = new Date()) {
  const hours = String(now.getHours()).padStart(2, "0");

  const minutes = String(now.getMinutes()).padStart(2, "0");

  return `${hours}:${minutes}`;
}

// Convert 24-Hour Time to 12-Hour Format

export function formatTime(time) {
  const [hours, minutes] = time.split(":");

  const hour = Number(hours);

  const ampm = hour >= 12 ? "PM" : "AM";

  const formattedHours = String(
    hour % 12 || 12
  ).padStart(2, "0");

  return `${formattedHours}:${minutes} ${ampm}`;
}




export function formatStopwatchTime(time) {
  const hours = Math.floor(time / 3600000);

  const minutes = Math.floor(
    (time / 60000) % 60
  );

  const seconds = Math.floor(
    (time / 1000) % 60
  );

  const milliseconds = Math.floor(
    (time % 1000) / 10
  );

  return {
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
    milliseconds: String(milliseconds).padStart(2, "0"),
  };
}



export function formatTimerTime(time) {
  const totalSeconds = Math.ceil(time / 1000);

  const hours = Math.floor(totalSeconds / 3600);

  const minutes = Math.floor(
    (totalSeconds % 3600) / 60
  );

  const seconds = totalSeconds % 60;

  return {
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}



// Get City Time

export function getWorldTime(date, timezone, is24Hour) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !is24Hour,
    ...(is24Hour ? { hourCycle: "h23", hour12: undefined } : {}),
  }).format(date);
}

// Get City Date

export function getWorldDate(date, timezone) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: timezone,
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

// Check Day or Night

export function isDayTime(date, timezone) {
  const hour = new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone,
    hour: "2-digit",
    hourCycle: "h23",
  }).format(date);

  return Number(hour) >= 6 && Number(hour) < 18;
}


export function formatAnalogTime(
  time,
  is24Hour,
  showSeconds = true
) {
  return time.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    ...(showSeconds ? { second: "2-digit" } : {}),
    hourCycle: is24Hour ? "h23" : "h12",
  });
}



