import {
  buildStyles,
  CircularProgressbarWithChildren,
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import "./WQIGauge.css";

export default function WQIGauge({ value }) {
  // 🔥 SAFETY FIX (VERY IMPORTANT)
  const safeValue = Math.max(0, Math.min(100, Number(value) || 0));

  const getStatus = () => {
    if (safeValue >= 75) return "GOOD";
    if (safeValue >= 50) return "MODERATE";
    if (safeValue >= 30) return "POOR";
    return "CRITICAL";
  };

  const getColor = () => {
    if (safeValue >= 75) return "#22c55e";
    if (safeValue >= 50) return "#facc15";
    if (safeValue >= 30) return "#f97316";
    return "#ef4444";
  };

  const getMessage = () => {
    if (safeValue >= 75) return "Water is safe and optimal for fish growth";
    if (safeValue >= 50)
      return "Water quality is acceptable but needs monitoring";
    if (safeValue >= 30)
      return "Water quality is poor, corrective action required";
    return "Water is dangerous for aquatic life";
  };

  const color = getColor();

  return (
    <div className="gauge-container">
      {/* 🔥 PROGRESS */}
      <div className="gauge-wrapper">
        <CircularProgressbarWithChildren
          value={safeValue}
          styles={buildStyles({
            pathColor: color,
            trailColor: "#eef2f7",
            strokeLinecap: "round",
          })}
        >
          <div className="gauge-text">
            <h2>{safeValue}</h2>
            <span>/ 100</span>
          </div>
        </CircularProgressbarWithChildren>
      </div>

      {/* 🔥 STATUS */}
      <h3 className="gauge-title">
        Water Quality: <span style={{ color }}>{getStatus()}</span>
      </h3>

      {/* 🔥 MESSAGE */}
      <p className="gauge-sub">{getMessage()}</p>

      {/* 🔥 EXTRA VISUAL BAR */}
      <div className="gauge-bar">
        <div
          className="gauge-fill"
          style={{
            width: `${safeValue}%`,
            background: color,
          }}
        ></div>
      </div>
    </div>
  );
}
