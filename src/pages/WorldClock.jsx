
import { useState } from "react";

import {
  Globe,
  Search,
  Plus,
  Trash2,
  Sun,
  Moon,
} from "lucide-react";

import { cities } from "../data/cities";

import useWorldClock from "../hooks/useWorldClock";

import {
  getWorldTime,
  getWorldDate,
  isDayTime,
} from "../utils/timeUtils";

function WorldClock() {
  const [search, setSearch] = useState("");

  const {
    time,
    worldCities,
    selectedCities,
    is24Hour,
    setIs24Hour,
    addCity,
    removeCity,
  } = useWorldClock();

  // Search Cities

  const filteredCities = cities.filter((city) => {
    const searchValue = search.trim().toLowerCase();

    return (
      !selectedCities.includes(city.id) &&
      (
        city.name.toLowerCase().includes(searchValue) ||
        city.country.toLowerCase().includes(searchValue)
      )
    );
  });

  // Add Selected City

  function handleAddCity(id) {
    addCity(id);
    setSearch("");
  }

  return (
    <div className="world-clock-container">

      {/* Heading */}

      <div className="world-clock-heading">
        <Globe size={30} />
        <h2>World Clock</h2>
      </div>

      {/* Search Section */}

      <div className="world-search-card">

        <div className="world-search-wrapper">

          <div className="world-search-input">

            <Search size={20} />

            <input
              type="text"
              placeholder="Search city or country..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

          {/* Search Results */}

          {search.trim() && (
            <div className="world-search-results">

              {filteredCities.length === 0 ? (
                <p className="no-city-found">
                  No available city found.
                </p>
              ) : (
                filteredCities.map((city) => (
                  <button
                    key={city.id}
                    className="city-search-item"
                    onClick={() => handleAddCity(city.id)}
                  >

                    <div className="city-search-info">

                      <span className="city-flag">
                        {city.flag}
                      </span>

                      <div>
                        <h4>{city.name}</h4>
                        <p>{city.country}</p>
                      </div>

                    </div>

                    <Plus size={20} />

                  </button>
                ))
              )}

            </div>
          )}

        </div>

        {/* Time Format Buttons */}

        <div className="world-format-buttons">

          <button
            className={!is24Hour ? "active" : ""}
            onClick={() => setIs24Hour(false)}
          >
            12 Hour
          </button>

          <button
            className={is24Hour ? "active" : ""}
            onClick={() => setIs24Hour(true)}
          >
            24 Hour
          </button>

        </div>

      </div>

      {/* Selected Cities Heading */}

      <div className="world-list-heading">
        <h3>My World Clocks</h3>
        <span>{worldCities.length} Cities</span>
      </div>

      {/* Empty State */}

      {worldCities.length === 0 && (
        <div className="empty-world-clock">
          <Globe size={40} />
          <p>No cities added yet.</p>
          <span>Search and add your favorite cities.</span>
        </div>
      )}

      {/* World Clock Cards */}

      <div className="world-clock-grid">

        {worldCities.map((city) => {

          const dayTime = isDayTime(
            time,
            city.timezone
          );

          return (
            <div
              className={`world-clock-card ${
                dayTime ? "day-card" : "night-card"
              }`}
              key={city.id}
            >

              {/* City Header */}

              <div className="world-city-header">

                <div className="world-city-info">

                  <span className="city-flag">
                    {city.flag}
                  </span>

                  <div>
                    <h3>{city.name}</h3>
                    <p>{city.country}</p>
                  </div>

                </div>

                <button
                  className="remove-city-btn"
                  onClick={() => removeCity(city.id)}
                  title="Remove City"
                  aria-label={`Remove ${city.name}`}
                >
                  <Trash2 size={18} />
                </button>

              </div>

              {/* Day and Night Indicator */}

              <div
                className={`day-night-status ${
                  dayTime ? "day-status" : "night-status"
                }`}
              >

                {dayTime ? (
                  <Sun size={18} />
                ) : (
                  <Moon size={18} />
                )}

                <span>
                  {dayTime ? "Day Time" : "Night Time"}
                </span>

              </div>

              {/* Live City Time */}

              <h2 className="world-city-time">
                {getWorldTime(
                  time,
                  city.timezone,
                  is24Hour
                )}
              </h2>

              {/* City Date */}

              <p className="world-city-date">
                {getWorldDate(time, city.timezone)}
              </p>

              {/* Time Zone */}

              <div className="world-timezone">
                <Globe size={14} />
                <span>{city.timezone}</span>
              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default WorldClock;
