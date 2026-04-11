import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  BarElement,
  Legend,
} from "chart.js";

import { Line, Bar } from "react-chartjs-2";
import { useState, useRef } from "react";
import { generatePDFReport } from "./pdfGenerator.js";
import "./Analytics.css";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  BarElement,
  Legend,
);

export default function Analytics() {
  const [range, setRange] = useState(7);
  const exportRef = useRef();

  // 🔥 DATA
  const generateData = (days) => {
    const labels = Array.from({ length: days }, (_, i) => `D${i + 1}`);

    const temp = labels.map((_, i) => 26 + Math.sin(i / 2) * 2 + Math.random());
    const turbidity = labels.map(
      (_, i) => 14 + Math.sin(i / 1.5) * 5 + Math.random() * 2,
    );
    const ph = labels.map(() => 6.8 + Math.random() * 0.6);

    return { labels, temp, turbidity, ph };
  };

  const { labels, temp, turbidity, ph } = generateData(range);

  // 🔥 WQI (FOR UI CHART ONLY)
  const calculateWQI = (t, p, turb) => Math.round((t + p * 10 + turb / 2) / 3);

  // 🔥 GRADIENT
  const createGradient = (ctx, color) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, color + "30");
    gradient.addColorStop(1, color + "05");
    return gradient;
  };

  // 🔥 LINE DATA
  const lineData = {
    labels,
    datasets: [
      {
        label: "Temperature",
        data: temp,
        borderColor: "#0ea5e9",
        backgroundColor: (ctx) => createGradient(ctx.chart.ctx, "#0ea5e9"),
        fill: true,
        tension: 0.4,
        pointRadius: 0,
      },
      {
        label: "Turbidity",
        data: turbidity,
        borderColor: "#8b5cf6",
        backgroundColor: (ctx) => createGradient(ctx.chart.ctx, "#8b5cf6"),
        fill: true,
        tension: 0.4,
        pointRadius: 0,
      },
    ],
  };

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: "top" } },
  };

  // 🔥 BAR DATA
  const barData = {
    labels,
    datasets: [
      {
        label: "Temperature",
        data: temp,
        backgroundColor: "#0ea5e9",
      },
    ],
  };

  const wqiValues = labels.map((_, i) =>
    calculateWQI(temp[i], ph[i], turbidity[i]),
  );

  const wqiChart = {
    labels,
    datasets: [
      {
        label: "WQI",
        data: wqiValues,
        backgroundColor: "#10b981",
      },
    ],
  };

  // ✅ CLEAN HANDLER (ONLY CALL FUNCTION)
  const handleDownloadPDF = () => {
    generatePDFReport({
      labels,
      temp,
      turbidity,
      ph,
      range,
      exportRef,
    });
  };

  return (
    <div className="analytics-page">
      {/* HEADER */}
      <div className="analytics-header">
        <div>
          <h2>Analytics</h2>
          <p>Detailed water quality analysis</p>
        </div>

        <div className="header-actions">
          <div className="filters">
            {[7, 14, 30].map((d) => (
              <button
                key={d}
                className={range === d ? "active" : ""}
                onClick={() => setRange(d)}
              >
                {d}D
              </button>
            ))}
          </div>

          <button className="download-btn" onClick={handleDownloadPDF}>
            ⬇ Download Report
          </button>
        </div>
      </div>

      {/* EXPORT AREA */}
      <div ref={exportRef}>
        <div className="analytics-card">
          <h3>Sensor Trends</h3>
          <div className="chart-wrapper">
            <Line data={lineData} options={commonOptions} />
          </div>
        </div>

        <div className="analytics-bottom">
          <div className="analytics-card">
            <h4>Temperature</h4>
            <div className="chart-wrapper">
              <Bar data={barData} options={commonOptions} />
            </div>
          </div>

          <div className="analytics-card">
            <h4>WQI</h4>
            <div className="chart-wrapper">
              <Bar data={wqiChart} options={commonOptions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
