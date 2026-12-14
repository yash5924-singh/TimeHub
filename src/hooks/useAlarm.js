import { useContext } from "react";
import AlarmContext from "../context/AlarmContext";

function useAlarm() {

  const context = useContext(AlarmContext);

  if (!context) {
    throw new Error(
      "useAlarm must be used inside AlarmProvider"
    );
  }

  return context;
}

export default useAlarm;