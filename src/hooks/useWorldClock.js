
import { useState, useEffect } from "react";
import { cities } from "../data/cities";

function useWorldClock() {
  const [time, setTime] = useState(new Date());

  // Get Saved Cities from LocalStorage

  const [selectedCities, setSelectedCities] = useState(() => {
    try {
      const savedCities = localStorage.getItem(
        "timehub_world_cities"
      );

      if (savedCities) {
        const parsed = JSON.parse(savedCities);

        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Use default cities if saved data is invalid
    }

    return [1, 2, 3, 4];
  });

  // Time Format

  const [is24Hour, setIs24Hour] = useState(false);

  // 1. Update Live Time

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // 2. Save Selected Cities

  useEffect(() => {
    localStorage.setItem(
      "timehub_world_cities",
      JSON.stringify(selectedCities)
    );
  }, [selectedCities]);

  // 3. Add City

  function addCity(id) {
    setSelectedCities((prev) => {
      if (prev.includes(id)) {
        return prev;
      }

      return [...prev, id];
    });
  }

  // 4. Remove City

  function removeCity(id) {
    setSelectedCities((prev) =>
      prev.filter((cityId) => cityId !== id)
    );
  }

  // 5. Get Selected Cities Data

  const worldCities = selectedCities
    .map((id) => cities.find((city) => city.id === id))
    .filter(Boolean);

  return {
    time,
    worldCities,
    selectedCities,
    is24Hour,
    setIs24Hour,
    addCity,
    removeCity,
  };
}

export default useWorldClock;
