import "./AIInsights.css";
import { useMemo } from "react";
import { generateAIInsights } from "../../utils/aiEngine";
import { generatePredictionData } from "../../utils/predictionEngine";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import {
  Brain,
  Thermometer,
  Droplets,
  Waves,
  Activity,
  AlertTriangle,
  CheckCircle,
  Info,
} from "lucide-react";

const calculateWQI = (t, p, turb) => Math.round((t + p * 10 + turb / 2) / 3);

export default function AIInsights({ latest, chartData, wqi }) {
  const aiData = useMemo(() => {
    return generateAIInsights(latest, chartData, wqi);
  }, [latest, chartData, wqi]);

  const predictedData = generatePredictionData(chartData, 6);

  if (!latest || chartData.length === 0) return null;

  // 🔥 REAL DATA
  const realData = chartData.map((d, i) => ({
    ...d,
    time: new Date(Date.now() - (chartData.length - i) * 60000)
      .toLocaleTimeString()
      .slice(0, 5),
    wqi: calculateWQI(d.temp, d.ph, d.turbidity),
  }));

  // 🔥 FUTURE DATA
  const futureData = predictedData.map((d, i) => ({
    ...d,
    time: new Date(Date.now() + (i + 1) * 60000)
      .toLocaleTimeString()
      .slice(0, 5),
  }));

  const combinedData = [...realData, ...futureData];

  // 🔥 GRAPH
  const renderGraph = (dataKey, color, icon, title) => (
    <div className="graph-card">
      <div className="graph-header">
        <div className="icon">{icon}</div>
        <h3>{title}</h3>
      </div>

      <ResponsiveContainer width="100%" height={230}>
        <LineChart data={combinedData}>
          <CartesianGrid stroke="#eef2f7" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip
            contentStyle={{
              borderRadius: "10px",
              border: "1px solid #e5e7eb",
            }}
            formatter={(value, name) => {
              const labelMap = {
                temp: "Temperature",
                ph: "pH",
                turbidity: "Turbidity",
                wqi: "WQI",
              };
              return [value, labelMap[name] || name];
            }}
          />
          <Line
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2.5}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );

  // 🔥 STATUS
  const getStatus = () => {
    if (wqi >= 75) return { text: "GOOD", color: "#22c55e" };
    if (wqi >= 50) return { text: "MODERATE", color: "#facc15" };
    return { text: "POOR", color: "#ef4444" };
  };

  const status = getStatus();

  return (
    <div className="ai-page">
      {/* HEADER */}
      <div className="ai-header">
        <div>
          <h2>AI Insights Dashboard</h2>
          <p>Real-time + predicted water quality trends</p>
        </div>
      </div>

      {/* GRAPHS */}
      <div className="graphs-grid">
        {renderGraph("wqi", "#8b5cf6", <Activity />, "Water Quality Index")}
        {renderGraph("temp", "#0ea5e9", <Thermometer />, "Temperature")}
        {renderGraph("turbidity", "#f59e0b", <Waves />, "Turbidity")}
        {renderGraph("ph", "#22c55e", <Droplets />, "pH Level")}
      </div>

      {/* INSIGHTS */}
      <div className="insights-section">
        {/* WQI STATUS */}
        <div className="insight-card main-status">
          <div className="status-header">
            <h3>Overall Water Quality</h3>
            <span
              className="status-badge"
              style={{
                background: status.color + "20",
                color: status.color,
              }}
            >
              {status.text}
            </span>
          </div>

          <h2 className="wqi-value">{wqi}</h2>
          <p className="sub-text">Current WQI Score</p>
        </div>

        {/* RECOMMENDATIONS */}
        <div className="insight-card recommendation">
          <div className="card-head">
            <CheckCircle size={20} />
            <h3>Smart Recommendations</h3>
          </div>

          <div className="card-content">
            {aiData.messages.map((msg, i) => (
              <p key={i} className="list-item">
                {msg}
              </p>
            ))}
          </div>
        </div>

        {/* RISKS */}
        <div className="insight-card risk">
          <div className="card-head">
            <AlertTriangle size={20} />
            <h3>Risk Alerts</h3>
          </div>

          <div className="card-content">
            {aiData.risks.length === 0 ? (
              <p className="list-item">No major risks detected.</p>
            ) : (
              aiData.risks.map((risk, i) => (
                <p key={i} className="list-item">
                  {risk}
                </p>
              ))
            )}
          </div>
        </div>

        {/* KEY INSIGHTS */}
        <div className="insight-card info">
          <div className="card-head">
            <Info size={20} />
            <h3>Key Insights</h3>
          </div>

          <div className="card-content">
            <p className="list-item">
              Maintain stable feeding patterns to avoid turbidity spikes.
            </p>
            <p className="list-item">
              Monitor pH regularly to prevent fish stress.
            </p>
            <p className="list-item">
              Ensure proper aeration when temperature increases.
            </p>
            <p className="list-item">
              Improve filtration to maintain water clarity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
