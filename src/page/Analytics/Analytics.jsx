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

  /* 🔥 IMPROVED DATA (REALISTIC + MOSTLY GOOD) */
  const generateData = (days) => {
    const labels = Array.from({ length: days }, (_, i) => `D${i + 1}`);

    return {
      labels,
      temp: labels.map(() => 26 + Math.random() * 3), // 26–29
      turbidity: labels.map(
        (_, i) =>
          i % 10 === 0
            ? 40 + Math.random() * 10 // occasional bad spike
            : 10 + Math.random() * 10, // mostly good
      ),
      ph: labels.map(
        (_, i) =>
          i % 12 === 0
            ? 5.8 + Math.random() * 0.5 // occasional moderate
            : 7 + Math.random() * 0.8, // mostly good
      ),
    };
  };

  const { labels, temp, turbidity, ph } = generateData(range);

  /* 🔥 CORRECT WQI (NORMALIZED LIKE DASHBOARD) */
  const calculateWQI = (temp, ph, turbidity) => {
    const tempScore = Math.max(0, 100 - Math.abs(temp - 27) * 5);
    const phScore = Math.max(0, 100 - Math.abs(ph - 7.5) * 20);
    const turbScore = Math.max(0, 100 - turbidity * 2);

    return Math.round(tempScore * 0.3 + phScore * 0.3 + turbScore * 0.4);
  };

  const wqiValues = labels.map((_, i) =>
    calculateWQI(temp[i], ph[i], turbidity[i]),
  );

  const avg = (arr) => (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1);

  const avgTemp = avg(temp);
  const avgPh = avg(ph);
  const avgTurb = avg(turbidity);
  const avgWQI = avg(wqiValues);

  /* 🔥 STATUS FIX */
  const getStatus = () => {
    if (avgWQI >= 75) return { text: "GOOD", color: "#22c55e" };
    if (avgWQI >= 50) return { text: "MODERATE", color: "#facc15" };
    return { text: "POOR", color: "#ef4444" };
  };

  const getSuggestion = () => {
    if (avgWQI >= 75)
      return "Water quality is excellent. Maintain current conditions.";
    if (avgWQI >= 50) return "Slight fluctuations detected. Monitor regularly.";
    return "Poor water quality. Immediate corrective actions required.";
  };

  const status = getStatus();

  /* 🎨 GRADIENTS */
  const createGradient = (ctx, color) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, color + "30");
    gradient.addColorStop(1, color + "05");
    return gradient;
  };

  const createBarGradient = (ctx, color) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, color + "40");
    return gradient;
  };

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: "top" } },
  };

  const barStyle = (label, color, data) => ({
    labels,
    datasets: [
      {
        label,
        data,
        backgroundColor: (ctx) => createBarGradient(ctx.chart.ctx, color),
        borderRadius: 10,
      },
    ],
  });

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
      {
        label: "pH",
        data: ph,
        borderColor: "#22c55e",
        backgroundColor: (ctx) => createGradient(ctx.chart.ctx, "#22c55e"),
        fill: true,
        tension: 0.4,
        pointRadius: 0,
      },
    ],
  };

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
            Download Report
          </button>
        </div>
      </div>

      <div ref={exportRef}>
        {/* LINE */}
        <div className="analytics-card">
          <h3>Sensor Trends</h3>
          <div className="chart-wrapper">
            <Line data={lineData} options={commonOptions} />
          </div>
        </div>

        {/* WQI */}
        <div className="wqi-section">
          <div className="analytics-card wqi-card">
            <h3>Water Quality Index</h3>
            <div className="chart-wrapper">
              <Bar
                data={barStyle("WQI", "#10b981", wqiValues)}
                options={commonOptions}
              />
            </div>
          </div>

          {/* INSIGHT */}
          <div className="analytics-card insight-card">
            <div className="insight-header">
              <h3>Smart Insight</h3>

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

            <div className="insight-main">
              <h2>{avgWQI}</h2>
              <p>Average WQI</p>
            </div>

            <div className="insight-grid">
              <div className="stat-box">
                <p>Temp</p>
                <strong>{avgTemp}°C</strong>
              </div>

              <div className="stat-box">
                <p>pH</p>
                <strong>{avgPh}</strong>
              </div>

              <div className="stat-box">
                <p>Turbidity</p>
                <strong>{avgTurb} NTU</strong>
              </div>
            </div>

            <div className="tip">{getSuggestion()}</div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="analytics-bottom">
          <div className="analytics-card">
            <h4>Temperature</h4>
            <div className="chart-wrapper">
              <Bar data={barStyle("Temp", "#0ea5e9", temp)} />
            </div>
          </div>

          <div className="analytics-card">
            <h4>Turbidity</h4>
            <div className="chart-wrapper">
              <Bar data={barStyle("Turbidity", "#8b5cf6", turbidity)} />
            </div>
          </div>

          <div className="analytics-card">
            <h4>pH</h4>
            <div className="chart-wrapper">
              <Bar data={barStyle("pH", "#22c55e", ph)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
