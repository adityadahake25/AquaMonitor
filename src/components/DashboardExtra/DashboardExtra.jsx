import {
  Brain,
  AlertTriangle,
  Activity,
  Thermometer,
  Droplets,
  Waves,
  CheckCircle,
} from "lucide-react";

import {
  generateInsights,
  generateAlerts,
  generateTimeline,
} from "../../utils/dashboardEngine";

import "./DashboardExtra.css";

export default function DashboardExtra({ latest, chartData }) {
  // 🔥 DEBUG (REMOVE AFTER TEST)
  console.log("LATEST DATA:", latest);

  // ✅ SAFE DEFAULT
  const safeLatest = {
    temp: latest?.temp ?? 0,
    ph: latest?.ph ?? 7,
    turbidity: latest?.turbidity ?? 0,
  };

  const insights = generateInsights(safeLatest);
  const alerts = generateAlerts(safeLatest);
  const timeline = generateTimeline(safeLatest);

  const getStatus = () => {
    if (
      safeLatest.ph < 6.5 ||
      safeLatest.turbidity > 20 ||
      safeLatest.temp > 30
    ) {
      return { text: "Attention Needed", color: "#ef4444" };
    }
    return { text: "System Stable", color: "#22c55e" };
  };

  const status = getStatus();

  return (
    <div className="extra-container">
      {/* 🔥 SYSTEM STATUS */}
      <div className="summary-bar">
        <div>
          <h3>System Status</h3>
          <p style={{ color: status.color }}>{status.text}</p>
        </div>

        <div className="summary-stats">
          <div>
            <Thermometer size={16} />
            {safeLatest.temp}°C
          </div>

          <div>
            <Droplets size={16} />
            {safeLatest.ph}
          </div>

          <div>
            <Waves size={16} />
            {safeLatest.turbidity} NTU
          </div>
        </div>
      </div>

      {/* AI INSIGHTS */}
      <div className="panel">
        <div className="panel-title">
          <Brain size={18} /> AI Insights
        </div>

        {insights.length === 0 ? (
          <div className="empty-box">
            <CheckCircle size={18} />
            <p>All parameters are stable</p>
          </div>
        ) : (
          insights.map((i, idx) => (
            <div key={idx} className={`insight-card ${i.type}`}>
              <h4>{i.title}</h4>
              <p>{i.desc}</p>
            </div>
          ))
        )}
      </div>

      {/* ALERTS */}
      <div className="panel">
        <div className="panel-title">
          <AlertTriangle size={18} /> Recent Alerts
        </div>

        {alerts.length === 0 ? (
          <div className="empty-box">
            <CheckCircle size={18} />
            <p>No alerts. System running smoothly.</p>
          </div>
        ) : (
          alerts.map((a, idx) => (
            <div key={idx} className={`alert-item ${a.type}`}>
              <span className="dot"></span>
              <div>
                <h4>{a.title}</h4>
                <p>{a.value}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* TIMELINE */}
      <div className="panel">
        <div className="panel-title">
          <Activity size={18} /> Activity Timeline
        </div>

        <div className="timeline">
          {timeline.map((t, idx) => (
            <div key={idx} className="timeline-item">
              <span className="timeline-dot"></span>
              <div>
                <h4>{t.title}</h4>
                <p>{t.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
