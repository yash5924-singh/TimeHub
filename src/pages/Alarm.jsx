
import { useState } from "react";

import {
  AlarmClock as AlarmIcon,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";

import useAlarm from "../hooks/useAlarm";

import {
  formatTime,
  getCurrentTime,
} from "../utils/timeUtils";

function AlarmClock() {

  // Local Form States

  const [alarmTime, setAlarmTime] = useState("");
  const [label, setLabel] = useState("");
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  // Global Alarm State and Functions

  const {
    alarms,
    snoozedAlarms,
    addAlarm,
    updateAlarm,
    deleteAlarm,
    toggleAlarm,
  } = useAlarm();

  // Reset Form

  function resetForm() {
    setAlarmTime("");
    setLabel("");
    setEditId(null);
    setError("");
  }

  // Add and Update Alarm

  function handleSubmit(e) {

    e.preventDefault();

    if (!alarmTime) {
      setError("Please select alarm time");
      return;
    }

    if (editId !== null) {

      updateAlarm(editId, alarmTime, label);

    } else {

      addAlarm(alarmTime, label);

    }

    resetForm();
  }

  // Edit Alarm

  function editAlarm(alarm) {

    setEditId(alarm.id);
    setAlarmTime(alarm.time);
    setLabel(alarm.label);
    setError("");

  }

  // Delete Alarm

  function handleDelete(id) {

    deleteAlarm(id);

    if (editId === id) {
      resetForm();
    }

  }

  return (
    <div className="alarm-container">

      {/* Alarm Heading */}

      <div className="alarm-heading">

        <AlarmIcon size={30} />

        <h2>Alarm Clock</h2>

      </div>

      {/* Alarm Form */}

      <form
        className="alarm-form"
        onSubmit={handleSubmit}
      >

        <h3>
          {editId !== null
            ? "Edit Alarm"
            : "Set New Alarm"}
        </h3>

        <label htmlFor="alarmTime">
          Alarm Time
        </label>

        <input
          id="alarmTime"
          type="time"
          value={alarmTime}
          onChange={(e) => {
            setAlarmTime(e.target.value);
            setError("");
          }}
        />

        {error && (
          <span className="alarm-error">
            {error}
          </span>
        )}

        <label htmlFor="alarmLabel">
          Alarm Label
        </label>

        <input
          id="alarmLabel"
          type="text"
          placeholder="Enter alarm name"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />

        <button
          type="submit"
          className="add-alarm-btn"
        >

          <Plus size={18} />

          {editId !== null
            ? "Update Alarm"
            : "Add Alarm"}

        </button>

        {editId !== null && (
          <button
            type="button"
            className="cancel-alarm-btn"
            onClick={resetForm}
          >
            Cancel Edit
          </button>
        )}

      </form>

      {/* Alarm List */}

      <div className="alarm-list">

        <div className="alarm-list-heading">

          <h3>My Alarms</h3>

          <span>{alarms.length} Alarms</span>

        </div>

        {alarms.length === 0 && (
          <p className="empty-alarm">
            No alarms added yet.
          </p>
        )}

        {alarms.map((alarm) => {

          const snoozedAlarm = snoozedAlarms.find(
            (item) => item.id === alarm.id
          );

          return (
            <div
              className={`alarm-card ${
                !alarm.enabled ? "disabled-alarm" : ""
              }`}
              key={alarm.id}
            >

              <div className="alarm-info">

                <h2>{formatTime(alarm.time)}</h2>

                <p>{alarm.label}</p>

                {snoozedAlarm && (
                  <span className="snooze-status">

                    Snoozed until{" "}

                    {formatTime(
                      getCurrentTime(
                        new Date(snoozedAlarm.snoozeUntil)
                      )
                    )}

                  </span>
                )}

              </div>

              <div className="alarm-actions">

                {/* Enable / Disable */}

                <label className="alarm-switch">

                  <input
                    type="checkbox"
                    checked={alarm.enabled}
                    onChange={() => toggleAlarm(alarm.id)}
                    aria-label={`Enable ${alarm.label}`}
                  />

                  <span className="alarm-slider"></span>

                </label>

                {/* Edit Button */}

                <button
                  className="edit-alarm-btn"
                  onClick={() => editAlarm(alarm)}
                  title="Edit Alarm"
                  aria-label="Edit Alarm"
                >
                  <Pencil size={18} />
                </button>

                {/* Delete Button */}

                <button
                  className="delete-alarm-btn"
                  onClick={() => handleDelete(alarm.id)}
                  title="Delete Alarm"
                  aria-label="Delete Alarm"
                >
                  <Trash2 size={18} />
                </button>

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default AlarmClock;
