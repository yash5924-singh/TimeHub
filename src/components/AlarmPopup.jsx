import { BellRing } from "lucide-react";
import useAlarm from "../hooks/useAlarm";

import {
  formatTime,
  getCurrentTime,
} from "../utils/timeUtils";

function AlarmPopup() {

  const {
    ringingAlarm,
    audioError,
    stopAlarm,
    snoozeAlarm,
    playAlarmSound,
  } = useAlarm();

  if (!ringingAlarm) return null;

  return (
    <div className="alarm-overlay">

      <div
        className="ringing-popup"
        role="dialog"
        aria-modal="true"
        aria-label="Alarm ringing"
      >

        <BellRing
          size={50}
          className="ringing-icon"
        />

        <h2>Alarm Ringing!</h2>

        <h1>
          {formatTime(
            ringingAlarm.snoozeUntil
              ? getCurrentTime(
                  new Date(ringingAlarm.snoozeUntil)
                )
              : ringingAlarm.time
          )}
        </h1>

        <p>{ringingAlarm.label}</p>

        {audioError && (
          <>
            <p className="alarm-error">
              {audioError}
            </p>

            <button
              className="add-alarm-btn"
              onClick={playAlarmSound}
            >
              Play Sound
            </button>
          </>
        )}

        <div className="ringing-buttons">

          <button
            className="stop-alarm-btn"
            onClick={stopAlarm}
          >
            Stop Alarm
          </button>

          <button
            className="snooze-alarm-btn"
            onClick={snoozeAlarm}
          >
            Snooze 5 Min
          </button>

        </div>

      </div>

    </div>
  );
}

export default AlarmPopup;