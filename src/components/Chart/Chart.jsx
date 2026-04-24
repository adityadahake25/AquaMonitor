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

export default function ChartComponent({ chartData }) {
  if (!chartData || chartData.length === 0) {
    return <div className="chart-box">No Data</div>;
  }

  const labels = chartData.map((_, i) => i);

  /* 🔥 DYNAMIC RANGE FUNCTION */
  const getRange = (arr, padding = 0.5) => {
    const min = Math.min(...arr);
    const max = Math.max(...arr);

    return {
      min: min - padding,
      max: max + padding,
    };
  };

  /* 🔥 EXTRACT DATA */
  const tempData = chartData.map((d) => d.temp);
  const turbData = chartData.map((d) => d.turbidity);
  const phData = chartData.map((d) => d.ph);

  /* 🔥 GET DYNAMIC RANGES */
  const tempRange = getRange(tempData, 0.3);
  const turbRange = getRange(turbData, 20);
  const phRange = getRange(phData, 0.2);

  const data = {
    labels,
    datasets: [
      {
        label: "Turbidity",
        data: turbData,
        borderColor: "#f59e0b",
        yAxisID: "y1",
        tension: 0.4,
        fill: false,
        pointRadius: 0,
        borderWidth: 2,
      },
      {
        label: "Temperature",
        data: tempData,
        borderColor: "#0ea5e9",
        yAxisID: "y",
        tension: 0.4,
        fill: false,
        pointRadius: 0,
        borderWidth: 2,
      },
      {
        label: "pH",
        data: phData,
        borderColor: "#22c55e",
        yAxisID: "y2",
        tension: 0.4,
        fill: false,
        pointRadius: 0,
        borderWidth: 2,
      },
    ],
  };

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
          pointStyle: "circle",
          boxWidth: 8,
          padding: 15,
          color: "#6b7280",
          font: {
            size: 12,
            weight: "500",
          },
        },
      },

      tooltip: {
        backgroundColor: "#111827",
        titleColor: "#fff",
        bodyColor: "#fff",
        padding: 8,
        cornerRadius: 6,
      },
    },

    scales: {
      x: {
        grid: {
          color: "rgba(0,0,0,0.04)",
        },
        ticks: {
          color: "#9ca3af",
        },
      },

      /* 🌡 TEMPERATURE */
      y: {
        position: "left",
        min: tempRange.min,
        max: tempRange.max,
        title: {
          display: true,
          text: "Temp (°C)",
          color: "#6b7280",
        },
        grid: {
          color: "rgba(0,0,0,0.04)",
        },
        ticks: {
          color: "#0ea5e9",
        },
      },

      /* 🌊 TURBIDITY */
      y1: {
        position: "right",
        min: turbRange.min,
        max: turbRange.max,
        title: {
          display: true,
          text: "NTU",
          color: "#6b7280",
        },
        grid: {
          drawOnChartArea: false,
        },
        ticks: {
          color: "#f59e0b",
        },
      },

      /* 💧 pH */
      y2: {
        position: "right",
        offset: true,
        min: phRange.min,
        max: phRange.max,
        title: {
          display: true,
          text: "pH",
          color: "#6b7280",
        },
        grid: {
          drawOnChartArea: false,
        },
        ticks: {
          color: "#22c55e",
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
