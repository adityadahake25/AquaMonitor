import { useState } from "react";
import {
  AlertTriangle,
  Bell,
  Thermometer,
  Droplets,
  Waves,
} from "lucide-react";
import "./Alerts.css";
import { generateAlerts } from "../../utils/alertEngine";

export default function Alerts({ latest }) {
  const [filter, setFilter] = useState("all");

  const safeLatest = latest || {
    temp: 0,
    ph: 7,
    turbidity: 0,
  };

  const alerts = generateAlerts(safeLatest);

  const filtered =
    filter === "all" ? alerts : alerts.filter((a) => a.type === filter);

  const formatTime = (date) => {
    const diff = Math.floor((new Date() - date) / 60000);
    if (diff < 1) return "just now";
    if (diff < 60) return `${diff} min ago`;
    return `${Math.floor(diff / 60)} hr ago`;
  };

  const count = {
    total: alerts.length,
    critical: alerts.filter((a) => a.type === "critical").length,
    warning: alerts.filter((a) => a.type === "warning").length,
  };

  return (
    <div className="alerts-page">
      {/* 🔥 HEADER */}
      <div className="alerts-header">
        <div>
          <h2>Alerts & Monitoring</h2>
          <p>Real-time system warnings & safety alerts</p>
        </div>

        <div className="alert-stats">
          <div className="stat red">{count.critical} Critical</div>
          <div className="stat yellow">{count.warning} Warning</div>
        </div>
      </div>

      {/* 🔘 FILTER */}
      <div className="filter-bar">
        <button
          onClick={() => setFilter("all")}
          className={filter === "all" ? "active" : ""}
        >
          All
        </button>
        <button
          onClick={() => setFilter("critical")}
          className={filter === "critical" ? "active" : ""}
        >
          Critical
        </button>
        <button
          onClick={() => setFilter("warning")}
          className={filter === "warning" ? "active" : ""}
        >
          Warning
        </button>
      </div>

      {/* 📋 LIST */}
      <div className="alerts-list">
        {filtered.length === 0 ? (
          <div className="empty-box">
            <Bell size={40} />
            <h3>No Alerts 🎉</h3>
            <p>Everything is running smoothly</p>
          </div>
        ) : (
          filtered.map((a, i) => (
            <div key={i} className={`alert-card ${a.type}`}>
              {/* ICON */}
              <div className="alert-icon">
                {a.type === "critical" && <AlertTriangle />}
                {a.type === "warning" && <AlertTriangle />}
              </div>

              {/* CONTENT */}
              <div className="alert-content">
                <div className="alert-top">
                  <h4>{a.title}</h4>
                  <span className={`tag ${a.type}`}>
                    {a.type.toUpperCase()}
                  </span>
                </div>

                <p>{a.message}</p>
              </div>

              {/* TIME */}
              <div className="alert-time">{formatTime(a.time)}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
