
// Week days

export const weekDays = [
  "Sun", "Mon", "Tue", "Wed",
  "Thu", "Fri", "Sat",
];

// Months

export const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// Convert date into YYYY-MM-DD format

export function formatDateKey(date) {
  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// Generate calendar dates

export function getCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1).getDay();

  const daysInMonth = new Date(
    year,
    month + 1,
    0
  ).getDate();

  const totalCells =
    Math.ceil((firstDay + daysInMonth) / 7) * 7;

  return Array.from(
    { length: totalCells },
    (_, index) => {
      const date = new Date(
        year,
        month,
        index - firstDay + 1
      );

      return {
        date: date,
        day: date.getDate(),
        dateKey: formatDateKey(date),
        isCurrentMonth: date.getMonth() === month,
      };
    }
  );
}

// Format selected date

export function formatSelectedDate(dateKey) {
  const date = new Date(`${dateKey}T00:00:00`);

  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
