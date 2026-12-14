
import { useState, useEffect } from "react";

import {
  formatDateKey,
  getCalendarDays,
} from "../utils/calendarUtils";

const STORAGE_KEY = "timehub_calendar_events";

// Get saved events

function getSavedEvents() {
  try {
    const savedEvents =
      localStorage.getItem(STORAGE_KEY);

    const parsed = savedEvents
      ? JSON.parse(savedEvents)
      : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function useCalendar() {

  const [today, setToday] = useState(
    () => new Date()
  );

  const [currentDate, setCurrentDate] = useState(
    () => new Date()
  );

  const [selectedDate, setSelectedDate] = useState(
    () => formatDateKey(new Date())
  );

  const [events, setEvents] =
    useState(getSavedEvents);

  // Update today's date automatically

  useEffect(() => {
    const interval = setInterval(() => {
      setToday(new Date());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  // Save events in localStorage

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(events)
    );
  }, [events]);

  const year = currentDate.getFullYear();

  const month = currentDate.getMonth();

  const todayKey = formatDateKey(today);

  const calendarDays = getCalendarDays(year, month);

  // Previous Month

  function previousMonth() {
    setCurrentDate(
      (prev) =>
        new Date(
          prev.getFullYear(),
          prev.getMonth() - 1,
          1
        )
    );
  }

  // Next Month

  function nextMonth() {
    setCurrentDate(
      (prev) =>
        new Date(
          prev.getFullYear(),
          prev.getMonth() + 1,
          1
        )
    );
  }

  // Go to Today's Date

  function goToToday() {
    const now = new Date();

    setToday(now);
    setCurrentDate(now);
    setSelectedDate(formatDateKey(now));
  }

  // Change Month

  function changeMonth(value) {
    setCurrentDate(
      (prev) =>
        new Date(
          prev.getFullYear(),
          Number(value),
          1
        )
    );
  }

  // Change Year

  function changeYear(value) {
    setCurrentDate(
      (prev) =>
        new Date(
          Number(value),
          prev.getMonth(),
          1
        )
    );
  }

  // Select Calendar Date

  function selectDate(date) {
    setSelectedDate(formatDateKey(date));

    setCurrentDate(
      new Date(
        date.getFullYear(),
        date.getMonth(),
        1
      )
    );
  }

  // Create Event

  function addEvent(eventData) {
    const newEvent = {
      ...eventData,
      id: crypto.randomUUID(),
    };

    setEvents((prev) => [...prev, newEvent]);
  }

  // Update Event

  function updateEvent(id, eventData) {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === id
          ? { ...event, ...eventData, id }
          : event
      )
    );
  }

  // Delete Event

  function deleteEvent(id) {
    setEvents((prev) =>
      prev.filter((event) => event.id !== id)
    );
  }

  // Get events of selected date

  const selectedEvents = events
    .filter(
      (event) => event.date === selectedDate
    )
    .sort(
      (a, b) => a.time.localeCompare(b.time)
    );

  // Get events for a particular date

  function getDateEvents(dateKey) {
    return events.filter(
      (event) => event.date === dateKey
    );
  }

  return {
    year,
    month,
    todayKey,
    selectedDate,
    calendarDays,
    events,
    selectedEvents,
    previousMonth,
    nextMonth,
    goToToday,
    changeMonth,
    changeYear,
    selectDate,
    addEvent,
    updateEvent,
    deleteEvent,
    getDateEvents,
  };
}

export default useCalendar;
