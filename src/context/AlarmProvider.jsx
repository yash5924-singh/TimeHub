import { useState, useEffect, useRef } from "react";
import AlarmContext from "./AlarmContext";
import { getCurrentTime } from "../utils/timeUtils";

// Read Data from LocalStorage

function getSavedData(key, defaultValue) {
  try {
    const data = localStorage.getItem(key);

    return data ? JSON.parse(data) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function AlarmProvider({ children }) {

  // 1. Global Alarm States

  const [alarms, setAlarms] = useState(() =>
    getSavedData("timehub_alarms", [])
  );

  const [snoozedAlarms, setSnoozedAlarms] = useState(() =>
    getSavedData("timehub_snoozed_alarms", [])
  );

  const [ringingAlarm, setRingingAlarm] = useState(null);

  const [audioError, setAudioError] = useState("");

  // References

  const audioRef = useRef(null);

  const triggeredAlarms = useRef(new Map());

  // 2. Save Alarms in LocalStorage

  useEffect(() => {
    localStorage.setItem(
      "timehub_alarms",
      JSON.stringify(alarms)
    );
  }, [alarms]);

  // 3. Save Snoozed Alarms

  useEffect(() => {
    localStorage.setItem(
      "timehub_snoozed_alarms",
      JSON.stringify(snoozedAlarms)
    );
  }, [snoozedAlarms]);

  // 4. Check Alarms Every Second

  useEffect(() => {
    const interval = setInterval(() => {

      if (ringingAlarm) return;

      const now = new Date();

      const currentTime = getCurrentTime(now);

      const currentMinute = Math.floor(
        now.getTime() / 60000
      );

      // Check Snoozed Alarms

      const snoozedAlarm = snoozedAlarms.find(
        (alarm) =>
          alarm.snoozeUntil <= now.getTime() &&
          alarms.some(
            (item) => item.id === alarm.id && item.enabled
          )
      );

      if (snoozedAlarm) {

        triggeredAlarms.current.set(
          snoozedAlarm.id,
          currentMinute
        );

        setRingingAlarm(snoozedAlarm);

        setSnoozedAlarms((prev) =>
          prev.filter(
            (alarm) => alarm.id !== snoozedAlarm.id
          )
        );

        return;
      }

      // Check Normal Alarms

      const matchedAlarm = alarms.find(
        (alarm) =>
          alarm.enabled &&
          alarm.time === currentTime &&
          triggeredAlarms.current.get(alarm.id) !==
            currentMinute &&
          !snoozedAlarms.some(
            (item) => item.id === alarm.id
          )
      );

      if (matchedAlarm) {

        triggeredAlarms.current.set(
          matchedAlarm.id,
          currentMinute
        );

        setRingingAlarm(matchedAlarm);
      }

    }, 1000);

    return () => clearInterval(interval);

  }, [alarms, ringingAlarm, snoozedAlarms]);

  // 5. Play Alarm Audio

  useEffect(() => {

    const audio = audioRef.current;

    if (!audio) return;

    let cancelled = false;

    if (ringingAlarm) {

      audio.currentTime = 0;

      audio.play().catch(() => {
        if (!cancelled) {
          setAudioError(
            "Click Play Sound to enable alarm audio."
          );
        }
      });

    } else {

      audio.pause();
      audio.currentTime = 0;

    }

    return () => {
      cancelled = true;
      audio.pause();
    };

  }, [ringingAlarm]);

  // 6. Add Alarm

  function addAlarm(time, label) {
  const newAlarm = {
    id: crypto.randomUUID?.() ??
        `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    time: time,
    label: label.trim() || "Alarm",
    enabled: true,
  };

  setAlarms((prev) => [...prev, newAlarm]);
}

  // 7. Update Alarm

  function updateAlarm(id, time, label) {

    setAlarms((prev) =>
      prev.map((alarm) =>
        alarm.id === id
          ? {
              ...alarm,
              time: time,
              label: label.trim() || "Alarm",
            }
          : alarm
      )
    );

    cancelSnooze(id);

    if (ringingAlarm?.id === id) {
      stopAlarm();
    }
  }

  // 8. Delete Alarm

  function deleteAlarm(id) {

    setAlarms((prev) =>
      prev.filter((alarm) => alarm.id !== id)
    );

    cancelSnooze(id);

    triggeredAlarms.current.delete(id);

    if (ringingAlarm?.id === id) {
      stopAlarm();
    }
  }

  // 9. Enable or Disable Alarm

  function toggleAlarm(id) {

    setAlarms((prev) =>
      prev.map((alarm) =>
        alarm.id === id
          ? { ...alarm, enabled: !alarm.enabled }
          : alarm
      )
    );

    cancelSnooze(id);

    if (ringingAlarm?.id === id) {
      stopAlarm();
    }
  }

  // 10. Cancel Pending Snooze

  function cancelSnooze(id) {

    setSnoozedAlarms((prev) =>
      prev.filter((alarm) => alarm.id !== id)
    );
  }

  // 11. Stop Alarm

  function stopAlarm() {

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    setRingingAlarm(null);
    setAudioError("");
  }

  // 12. Snooze Alarm

  function snoozeAlarm() {

    if (!ringingAlarm) return;

    const snoozeUntil = Date.now() + 5 * 60 * 1000;

    const snoozedAlarm = {
      ...ringingAlarm,
      snoozeUntil: snoozeUntil,
    };

    setSnoozedAlarms((prev) => [
      ...prev.filter(
        (alarm) => alarm.id !== ringingAlarm.id
      ),
      snoozedAlarm,
    ]);

    stopAlarm();
  }

  // 13. Manually Play Alarm Sound

  function playAlarmSound() {

    audioRef.current
      ?.play()
      .then(() => setAudioError(""))
      .catch(() => {
        setAudioError("Unable to play alarm sound.");
      });
  }

  // 14. Context Values

  const value = {
    alarms,
    snoozedAlarms,
    ringingAlarm,
    audioError,
    addAlarm,
    updateAlarm,
    deleteAlarm,
    toggleAlarm,
    stopAlarm,
    snoozeAlarm,
    playAlarmSound,
  };

  return (
    <AlarmContext.Provider value={value}>

      {children}

      <audio
        ref={audioRef}
        src="/sounds/AlarmSound.mp3"
        preload="auto"
        loop
      />

    </AlarmContext.Provider>
  );
}

export default AlarmProvider;