import { useState } from "react";
import {
  Settings,
  Thermometer,
  Droplets,
  Waves,
  Bell,
  Database,
  Moon,
  RotateCcw,
} from "lucide-react";

import "./Settings.css";

export default function SettingsPage() {
  const [tempMax, setTempMax] = useState(29);
  const [phMin, setPhMin] = useState(6.5);
  const [phMax, setPhMax] = useState(8.5);
  const [turbMax, setTurbMax] = useState(20);

  const [alerts, setAlerts] = useState(true);
  const [smoothing, setSmoothing] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="settings-container">
      <div className="settings-header">
        <Settings size={22} />
        <h2>System Settings</h2>
      </div>

      {/* SENSOR */}
      <div className="settings-card">
        <div className="card-title">
          <Thermometer size={18} />
          <h3>Sensor Thresholds</h3>
        </div>

        <div className="setting-item">
          <label>Temperature Max (°C)</label>
          <div className="slider-row">
            <input
              type="range"
              min="20"
              max="40"
              value={tempMax}
              onChange={(e) => setTempMax(e.target.value)}
            />
            <span>{tempMax}</span>
          </div>
        </div>

        <div className="setting-item">
          <label>pH Range</label>
          <div className="ph-range">
            <input
              type="number"
              step="0.1"
              value={phMin}
              onChange={(e) => setPhMin(e.target.value)}
            />
            <span>to</span>
            <input
              type="number"
              step="0.1"
              value={phMax}
              onChange={(e) => setPhMax(e.target.value)}
            />
          </div>
        </div>

        <div className="setting-item">
          <label>Turbidity Max (NTU)</label>
          <div className="slider-row">
            <input
              type="range"
              min="0"
              max="100"
              value={turbMax}
              onChange={(e) => setTurbMax(e.target.value)}
            />
            <span>{turbMax}</span>
          </div>
        </div>
      </div>

      {/* ALERTS */}
      <div className="settings-card glass">
        <div className="card-title">
          <Bell size={18} />
          <h3>Alerts</h3>
        </div>

        <div className="toggle-row">
          <span>Enable Alerts</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={alerts}
              onChange={() => setAlerts(!alerts)}
            />
            <span className="slider"></span>
          </label>
        </div>
      </div>

      {/* DATA */}
      <div className="settings-card glass">
        <div className="card-title">
          <Database size={18} />
          <h3>Data Settings</h3>
        </div>

        <div className="toggle-row">
          <span>Enable Smoothing</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={smoothing}
              onChange={() => setSmoothing(!smoothing)}
            />
            <span className="slider"></span>
          </label>
        </div>
      </div>

      {/* SYSTEM */}
      <div className="settings-card glass">
        <div className="card-title">
          <Moon size={18} />
          <h3>System</h3>
        </div>

        <div className="toggle-row">
          <span>Dark Mode</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
            <span className="slider"></span>
          </label>
        </div>

        <button className="reset-btn">
          <RotateCcw size={16} />
          Reset System
        </button>
      </div>
    </div>
  );
}
