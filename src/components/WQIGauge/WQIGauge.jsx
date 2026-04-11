import {
  buildStyles,
  CircularProgressbarWithChildren,
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import "./WQIGauge.css";

export default function WQIGauge({ value }) {
  const getStatus = () => {
    if (value >= 75) return "GOOD";
    if (value >= 50) return "MODERATE";
    if (value >= 30) return "POOR";
    return "CRITICAL";
  };

  const getColor = () => {
    if (value >= 75) return "#22c55e";
    if (value >= 50) return "#facc15";
    if (value >= 30) return "#f97316";
    return "#ef4444";
  };

  const getMessage = () => {
    if (value >= 75) return "Water is safe and optimal for fish growth";
    if (value >= 50) return "Water quality is acceptable but needs monitoring";
    if (value >= 30) return "Water quality is poor, corrective action required";
    return "Water is dangerous for aquatic life";
  };

  const color = getColor();

  return (
    <div className="gauge-container">
      <div className="gauge-wrapper">
        <CircularProgressbarWithChildren
          value={value}
          styles={buildStyles({
            pathColor: color,
            trailColor: "#e5e7eb",
            strokeLinecap: "round",
          })}
        >
          <div className="gauge-text">
            <h2>{value}</h2>
            <span>/ 100</span>
          </div>
        </CircularProgressbarWithChildren>
      </div>

      <h3 className="gauge-title">
        Water Quality: <span style={{ color }}>{getStatus()}</span>
      </h3>

      <p className="gauge-sub">{getMessage()}</p>
    </div>
  );
}
