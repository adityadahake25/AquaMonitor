import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
  Filler,
} from "chart.js";

import { Line } from "react-chartjs-2";
import "./Chart.css";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
  Filler,
);

export default function ChartComponent({ chartData, type }) {
  if (!chartData || chartData.length === 0) {
    return <div className="chart-box">No Data</div>;
  }

  const labels = chartData.map((d) => `T${d.time}`);

  /* 🔥 GRADIENT FUNCTION (SAME AS ANALYTICS) */
  const createGradient = (ctx, color) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, color + "30"); // strong top
    gradient.addColorStop(1, color + "05"); // fade bottom
    return gradient;
  };

  const baseDataset = (label, data, color) => ({
    label,
    data,
    borderColor: color,
    backgroundColor: (ctx) => createGradient(ctx.chart.ctx, color),
    tension: 0.4,
    fill: true,

    pointRadius: 0,
    borderWidth: 2,
  });

  const datasets =
    type === "combined"
      ? [
          baseDataset(
            "Temperature",
            chartData.map((d) => d.temp),
            "#0ea5e9",
          ),
          baseDataset(
            "pH",
            chartData.map((d) => d.ph),
            "#22c55e",
          ),
          baseDataset(
            "Turbidity",
            chartData.map((d) => d.turbidity),
            "#f59e0b",
          ),
        ]
      : [];

  const data = { labels, datasets };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    interaction: {
      mode: "index",
      intersect: false,
    },

    plugins: {
      legend: {
        position: "top",
        labels: {
          boxWidth: 12,
          padding: 15,
        },
      },
      tooltip: {
        backgroundColor: "#111827",
        titleColor: "#fff",
        bodyColor: "#fff",
      },
    },

    scales: {
      x: {
        grid: { color: "#f1f5f9" },
        ticks: { color: "#6b7280" },
      },
      y: {
        beginAtZero: false,
        grace: "10%", // 🔥 spacing top
        grid: { color: "#f1f5f9" },
        ticks: { color: "#6b7280" },
      },
    },
  };

  return (
    <div className="chart-box">
      <div className="chart-wrapper">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
