import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Legend,
  Tooltip,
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
);

export default function ChartComponent({ chartData, type }) {
  if (!chartData || chartData.length === 0) {
    return <div className="chart-box">No Data</div>;
  }

  const labels = chartData.map((_, i) => i);

  const tempValues = chartData.map((d) => d.temp);
  const phValues = chartData.map((d) => d.ph);
  const turbValues = chartData.map((d) => d.turbidity);

  const getRange = (arr, padding = 1) => {
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    return [min - padding, max + padding];
  };

  const datasets =
    type === "combined"
      ? [
          // 🟠 TURBIDITY (BACKGROUND)
          {
            label: "Turbidity",
            data: turbValues,
            borderColor: "#f59e0b",
            borderWidth: 2,
            tension: 0.4,
            yAxisID: "yTurb",
            pointRadius: 0,
            order: 1,
          },

          // 🔵 TEMPERATURE (PRIMARY)
          {
            label: "Temperature",
            data: tempValues,
            borderColor: "#0ea5e9",
            borderWidth: 3, // 🔥 focus
            tension: 0.4,
            yAxisID: "yTemp",
            pointRadius: 0,
            order: 2,
          },

          // 🟢 PH (TOP + SHARP)
          {
            label: "pH",
            data: phValues,
            borderColor: "#22c55e",
            borderWidth: 2.5,
            tension: 0.4,
            yAxisID: "yPH",
            pointRadius: 0,
            order: 3,
          },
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
          usePointStyle: true,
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
      },

      /* 🔵 TEMPERATURE (LEFT) */
      yTemp: {
        position: "left",
        min: getRange(tempValues)[0],
        max: getRange(tempValues)[1],
        ticks: { color: "#0ea5e9" },
        title: {
          display: true,
          text: "Temp (°C)",
        },
      },

      /* 🟠 TURBIDITY (RIGHT) */
      yTurb: {
        position: "right",
        min: 0,
        max: Math.max(...turbValues) + 50,
        ticks: { color: "#f59e0b" },
        grid: { drawOnChartArea: false },
        title: {
          display: true,
          text: "NTU",
        },
      },

      /* 🟢 PH (RIGHT OFFSET) */
      yPH: {
        position: "right",
        offset: true,
        min: getRange(phValues, 0.3)[0],
        max: getRange(phValues, 0.3)[1],
        ticks: { color: "#22c55e" },
        grid: { drawOnChartArea: false },
        title: {
          display: true,
          text: "pH",
        },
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
