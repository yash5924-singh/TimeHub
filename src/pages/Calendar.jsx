
import { useState } from "react";

import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Plus,
  Pencil,
  Trash2,
  Clock,
  X,
} from "lucide-react";

import useCalendar from "../hooks/useCalendar";

import {
  weekDays,
  months,
  formatSelectedDate,
} from "../utils/calendarUtils";

const initialForm = {
  title: "",
  time: "",
  category: "Personal",
  description: "",
};

function Calendar() {

  const {
    year,
    month,
    todayKey,
    selectedDate,
    calendarDays,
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
  } = useCalendar();

  // Form States

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] =
    useState(initialForm);

  const [editId, setEditId] = useState(null);

  const [error, setError] = useState("");

  const categories = [
    "Personal",
    "Work",
    "Study",
    "Birthday",
    "Other",
  ];

  // Generate years

  const startYear = Math.min(1900, year);
  const endYear = Math.max(2100, year);

  const years = Array.from(
    { length: endYear - startYear + 1 },
    (_, index) => startYear + index
  );

  // Handle Input Change

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  }

  // Reset Form

  function resetForm() {
    setFormData(initialForm);
    setEditId(null);
    setError("");
    setShowForm(false);
  }

  // Add Event Form

  function openAddForm() {
    setFormData(initialForm);
    setEditId(null);
    setError("");
    setShowForm(true);
  }

  // Handle Date Selection

  function handleSelectDate(date) {
    selectDate(date);
    resetForm();
  }

  // Handle Event Submit

  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.title.trim()) {
      setError("Please enter event title");
      return;
    }

    if (!formData.time) {
      setError("Please select event time");
      return;
    }

    const eventData = {
      ...formData,
      title: formData.title.trim(),
      description: formData.description.trim(),
      date: selectedDate,
    };

    if (editId !== null) {
      updateEvent(editId, eventData);
    } else {
      addEvent(eventData);
    }

    resetForm();
  }

  // Edit Event

  function handleEdit(event) {
    setFormData({
      title: event.title,
      time: event.time,
      category: event.category,
      description: event.description,
    });

    setEditId(event.id);
    setError("");
    setShowForm(true);
  }

  // Delete Event

  function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmDelete) return;

    deleteEvent(id);

    if (editId === id) {
      resetForm();
    }
  }

  return (
    <div className="calendar-container">

      {/* Heading */}

      <div className="calendar-heading">
        <CalendarDays size={30} />
        <h2>Calendar</h2>
      </div>

      {/* Calendar Card */}

      <div className="calendar-card">

        {/* Month and Year Navigation */}

        <div className="calendar-navigation">

          <button
            className="calendar-nav-btn"
            onClick={previousMonth}
            aria-label="Previous month"
          >
            <ChevronLeft size={22} />
          </button>

          <div className="calendar-selects">

            <select
              value={month}
              aria-label="Select month"
              onChange={(e) =>
                changeMonth(e.target.value)
              }
            >
              {months.map((name, index) => (
                <option key={name} value={index}>
                  {name}
                </option>
              ))}
            </select>

            <select
              value={year}
              aria-label="Select year"
              onChange={(e) =>
                changeYear(e.target.value)
              }
            >
              {years.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>

          </div>

          <button
            className="calendar-nav-btn"
            onClick={nextMonth}
            aria-label="Next month"
          >
            <ChevronRight size={22} />
          </button>

        </div>

        {/* Today Button */}

        <button
          className="calendar-today-btn"
          onClick={() => {
            goToToday();
            resetForm();
          }}
        >
          Today
        </button>

        {/* Week Days */}

        <div className="calendar-weekdays">

          {weekDays.map((day) => (
            <span key={day}>{day}</span>
          ))}

        </div>

        {/* Calendar Dates */}

        <div className="calendar-grid">

          {calendarDays.map((day) => {

            const dateEvents =
              getDateEvents(day.dateKey);

            return (
              <button
                key={day.dateKey}
                className={`calendar-day
                  ${
                    !day.isCurrentMonth
                      ? "outside-month"
                      : ""
                  }
                  ${
                    day.dateKey === todayKey
                      ? "today"
                      : ""
                  }
                  ${
                    day.dateKey === selectedDate
                      ? "selected-day"
                      : ""
                  }
                `}
                onClick={() =>
                  handleSelectDate(day.date)
                }
                aria-label={`${formatSelectedDate(
                  day.dateKey
                )}, ${dateEvents.length} events`}
                aria-pressed={
                  day.dateKey === selectedDate
                }
              >

                <span>{day.day}</span>

                {dateEvents.length > 0 && (
                  <div className="calendar-event-dots">

                    {dateEvents
                      .slice(0, 3)
                      .map((event) => (
                        <span
                          key={event.id}
                          className={`event-dot ${event.category.toLowerCase()}`}
                        ></span>
                      ))}

                  </div>
                )}

              </button>
            );
          })}

        </div>

      </div>

      {/* Events Section */}

      <div className="calendar-events-card">

        <div className="calendar-events-heading">

          <div>
            <h3>Events</h3>
            <p>
              {formatSelectedDate(selectedDate)}
            </p>
          </div>

          <button
            className="calendar-add-btn"
            onClick={openAddForm}
          >
            <Plus size={18} />
            Add Event
          </button>

        </div>

        {/* Event Form */}

        {showForm && (
          <form
            className="calendar-event-form"
            onSubmit={handleSubmit}
          >

            <div className="event-form-heading">

              <h3>
                {editId !== null
                  ? "Edit Event"
                  : "Create Event"}
              </h3>

              <button
                type="button"
                className="close-event-form"
                onClick={resetForm}
                aria-label="Close event form"
              >
                <X size={20} />
              </button>

            </div>

            <label htmlFor="eventTitle">
              Event Title
            </label>

            <input
              id="eventTitle"
              type="text"
              name="title"
              placeholder="Enter event title"
              value={formData.title}
              onChange={handleChange}
              maxLength={100}
            />

            <label htmlFor="eventTime">
              Event Time
            </label>

            <input
              id="eventTime"
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
            />

            <label htmlFor="eventCategory">
              Category
            </label>

            <select
              id="eventCategory"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >

              {categories.map((category) => (
                <option
                  key={category}
                  value={category}
                >
                  {category}
                </option>
              ))}

            </select>

            <label htmlFor="eventDescription">
              Description
            </label>

            <textarea
              id="eventDescription"
              name="description"
              placeholder="Enter event description (optional)"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              maxLength={500}
            />

            {error && (
              <p className="calendar-error">
                {error}
              </p>
            )}

            <div className="event-form-buttons">

              <button
                type="submit"
                className="calendar-save-btn"
              >
                {editId !== null
                  ? "Update Event"
                  : "Save Event"}
              </button>

              <button
                type="button"
                className="calendar-cancel-btn"
                onClick={resetForm}
              >
                Cancel
              </button>

            </div>

          </form>
        )}

        {/* Empty Events */}

        {selectedEvents.length === 0 && (
          <div className="empty-calendar-events">

            <CalendarDays size={40} />

            <p>No events scheduled.</p>

            <span>
              Add an event for this date.
            </span>

          </div>
        )}

        {/* Event List */}

        <div className="calendar-event-list">

          {selectedEvents.map((event) => (
            <div
              key={event.id}
              className={`calendar-event-item ${event.category.toLowerCase()}`}
            >

              <div className="calendar-event-info">

                <h3>{event.title}</h3>

                <div className="calendar-event-meta">

                  <span>
                    <Clock size={14} />

                    {event.time}
                  </span>

                  <span
                    className={`event-category ${event.category.toLowerCase()}`}
                  >
                    {event.category}
                  </span>

                </div>

                {event.description && (
                  <p>{event.description}</p>
                )}

              </div>

              <div className="calendar-event-actions">

                <button
                  className="calendar-edit-btn"
                  onClick={() => handleEdit(event)}
                  aria-label={`Edit ${event.title}`}
                >
                  <Pencil size={18} />
                </button>

                <button
                  className="calendar-delete-btn"
                  onClick={() =>
                    handleDelete(event.id)
                  }
                  aria-label={`Delete ${event.title}`}
                >
                  <Trash2 size={18} />
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default Calendar;
