import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AlarmPopup from "./components/AlarmPopup";

import DigitalClock from "./pages/DigitalClock";
import AlarmClock from "./pages/Alarm";
import Stopwatch from "./pages/Stopwatch";
import Timer from "./pages/Timer";
import WorldClock from "./pages/WorldClock";
import AnalogClock from "./pages/AnalogClock";
import Calendar from "./pages/Calendar";
import NotFound from "./pages/NotFound";

import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<DigitalClock />} />

          <Route path="/alarm" element={<AlarmClock />} />

          <Route path="/stopwatch" element={<Stopwatch />} />

          <Route path="/timer" element={<Timer />} />

          <Route path="/world-clock" element={<WorldClock />} />

          <Route path="/analog-clock" element={<AnalogClock />} />

          <Route path="/calendar" element={<Calendar />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />

      {/* Global Alarm Popup */}

      <AlarmPopup />
    </div>
  );
}

export default App;
