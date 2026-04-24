import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Filler,
} from "chart.js";

import { Thermometer, Droplets, Waves } from "lucide-react";
import "./Card.css";
import { useMemo } from "react";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Filler,
);

export default function Card({ title, value, unit, dataKey, chartData }) {
  // 🔥 SAFE DATA
  const safeData = Array.isArray(chartData) ? chartData : [];

  // 🎨 COLOR
  const getColor = () => {
    if (dataKey === "temp") return "#0ea5e9";
    if (dataKey === "ph") return "#22c55e";
    if (dataKey === "turbidity") return "#f59e0b";
    return "#64748b"; // default
  };

  // 🔥 ICON
  const getIcon = () => {
    if (dataKey === "temp") return <Thermometer size={18} />;
    if (dataKey === "ph") return <Droplets size={18} />;
    return <Waves size={18} />;
  };

  const color = getColor();

  // 🔥 FORMAT VALUE (VERY IMPORTANT)
  const formattedValue =
    value !== undefined && value !== null ? Number(value).toFixed(2) : "--";

  // 📊 CHART DATA (MEMOIZED)
  const data = useMemo(
    () => ({
      labels: safeData.map((_, i) => i),
      datasets: [
        {
          data: safeData.map((d) => d[dataKey] ?? 0),
          borderColor: color,
          tension: 0.4,
          fill: true,

          backgroundColor: (context) => {
            const { chart } = context;
            const { ctx } = chart;

            const gradient = ctx.createLinearGradient(0, 0, 0, 90);
            gradient.addColorStop(0, color + "20");
            gradient.addColorStop(1, color + "00");

            return gradient;
          },

          pointRadius: 0,
          borderWidth: 1.5,
        },
      ],
    }),
    [safeData, dataKey, color],
  );

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: false, // 🔥 smoother realtime
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#111827",
        titleColor: "#fff",
        bodyColor: "#fff",
      },
    },
    scales: {
      x: { display: false },
      y: { display: false },
    },
  };

  return (
    <div className="card">
      <div className="card-header">
        <div className="left">
          <div
            className="icon"
            style={{
              background: color + "20",
              color: color,
            }}
          >
            {getIcon()}
          </div>
          <span className="card-title">{title}</span>
        </div>

        <span className="dot" style={{ background: color }}></span>
      </div>

      {/* 🔥 FIXED VALUE DISPLAY */}
      <div className="card-value">
        {formattedValue} <span>{unit}</span>
      </div>

      <div className="mini-chart">
        {safeData.length > 0 ? (
          <Line data={data} options={options} />
        ) : (
          <div style={{ textAlign: "center", fontSize: 12 }}>No Data</div>
        )}
      </div>
    </div>
  );
}
