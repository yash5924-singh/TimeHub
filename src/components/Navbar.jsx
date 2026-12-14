import { Clock } from "lucide-react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <Clock size={28} />
        <h2>TimeHub</h2>
      </div>

      <ul className="nav-links">
        <li>
          <NavLink to="/" end>
            Clock
          </NavLink>
        </li>

        <li>
          <NavLink to="/alarm">Alarm</NavLink>
        </li>

        <li>
          <NavLink to="/stopwatch">Stopwatch</NavLink>
        </li>

        <li>
          <NavLink to="/timer">Timer</NavLink>
        </li>

        <li>
          <NavLink to="/world-clock">World Clock</NavLink>
        </li>
        <li>
          <NavLink to="/analog-clock">Analog Clock</NavLink>
        </li>
        <li>
          <NavLink to="/calendar">Calendar</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
