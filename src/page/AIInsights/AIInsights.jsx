import "./AIInsights.css";
import { useMemo, useEffect, useState } from "react";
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
  const [tick, setTick] = useState(0);

  // 🔄 Force refresh every 5 sec (live time)
  useEffect(() => {
    const interval = setInterval(() => {
      setTick((t) => t + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const aiData = useMemo(() => {
    return generateAIInsights(latest, chartData, wqi);
  }, [latest, chartData, wqi]);

  const predictedData = useMemo(() => {
    return generatePredictionData(chartData, 6);
  }, [chartData]);

  if (!latest || chartData.length === 0) return null;

  const TIME_STEP = 10 * 60 * 1000;

  // ✅ REAL CURRENT TIME (NO ROUNDING)
  const now = Date.now();

  // 📊 REAL DATA (PAST)
  const realData = chartData.map((d, i) => {
    const time = new Date(now - (chartData.length - i - 1) * TIME_STEP);

    return {
      ...d,
      time: time.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      wqi: calculateWQI(d.temp, d.ph, d.turbidity),
    };
  });

  // 🔮 FUTURE DATA (STARTS FROM CURRENT TIME)
  const futureData = predictedData.map((d, i) => {
    const time = new Date(now + (i + 1) * TIME_STEP);

    return {
      ...d,
      time: time.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
  });

  const combinedData = [...realData, ...futureData];

  const renderGraph = (dataKey, color, icon, title) => (
    <div className="graph-card">
      <div className="graph-header">
        {icon}
        <h3>{title}</h3>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={combinedData}>
          <CartesianGrid stroke="#f1f5f9" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );

  const getStatus = () => {
    if (wqi >= 75) return { text: "Good", color: "#22c55e" };
    if (wqi >= 50) return { text: "Moderate", color: "#facc15" };
    return { text: "Poor", color: "#ef4444" };
  };

  const status = getStatus();

  return (
    <div className="ai-page">
      <div className="ai-header">
        <h2>AI Water Insights</h2>
        <p>Real-time monitoring & AI prediction</p>
      </div>

      {/* GRAPHS */}
      <div className="graphs-grid">
        {renderGraph("wqi", "#8b5cf6", <Activity />, "WQI")}
        {renderGraph("temp", "#0ea5e9", <Thermometer />, "Temperature")}
        {renderGraph("turbidity", "#f59e0b", <Waves />, "Turbidity")}
        {renderGraph("ph", "#22c55e", <Droplets />, "pH")}
      </div>

      {/* DASHBOARD */}
      <div className="dashboard">
        <div className="card wqi">
          <h4>Water Quality Index</h4>
          <h1>{wqi}</h1>
          <span style={{ color: status.color }}>{status.text}</span>
        </div>

        <div className="card">
          <div className="card-head">
            <CheckCircle size={18} />
            <h4>Recommendations</h4>
          </div>
          {aiData.messages.map((msg, i) => (
            <p key={i} className="item">
              {msg}
            </p>
          ))}
        </div>

        <div className="card">
          <div className="card-head">
            <AlertTriangle size={18} />
            <h4>Risks</h4>
          </div>
          {aiData.risks.length === 0 ? (
            <p className="item">No major risks detected</p>
          ) : (
            aiData.risks.map((r, i) => (
              <p key={i} className="item">
                {r}
              </p>
            ))
          )}
        </div>

        <div className="card full">
          <div className="card-head">
            <Info size={18} />
            <h4>Key Insights</h4>
          </div>

          <div className="insight-grid">
            <div>🌡 Temperature affects oxygen</div>
            <div>💧 pH impacts fish health</div>
            <div>🌊 Turbidity affects clarity</div>
            <div>⚙ Filtration improves quality</div>
          </div>
        </div>
      </div>
    </div>
  );
}
