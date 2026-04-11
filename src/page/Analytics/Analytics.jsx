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

  const calculateWQI = (t, p, turb) => Math.round((t + p * 10 + turb / 2) / 3);

  const wqiValues = labels.map((_, i) =>
    calculateWQI(temp[i], ph[i], turbidity[i]),
  );

  const avg = (arr) => (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1);

  const avgTemp = avg(temp);
  const avgPh = avg(ph);
  const avgTurb = avg(turbidity);
  const avgWQI = avg(wqiValues);

  const getStatus = () => {
    if (avgWQI >= 75) return { text: "GOOD", color: "#22c55e" };
    if (avgWQI >= 50) return { text: "MODERATE", color: "#facc15" };
    return { text: "POOR", color: "#ef4444" };
  };

  const getSuggestion = () => {
    if (avgWQI >= 75)
      return "Maintain feeding and aeration levels for optimal growth.";
    if (avgWQI >= 50) return "Monitor water closely and reduce feed slightly.";
    return "Take immediate action: improve filtration and adjust water quality.";
  };

  const status = getStatus();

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
        borderSkipped: false,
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

      <div ref={exportRef}>
        {/* LINE */}
        <div className="analytics-card">
          <h3>Sensor Trends</h3>
          <div className="chart-wrapper">
            <Line data={lineData} options={commonOptions} />
          </div>
        </div>

        {/* WQI + INSIGHT */}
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

          <div className="analytics-card insight-card">
            {/* HEADER */}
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

            {/* BIG VALUE */}
            <div className="insight-main">
              <h2 className="gradient-text">{avgWQI}</h2>
              <p>Average WQI Score</p>
            </div>

            {/* STATS */}
            <div className="insight-grid">
              <div className="stat-box">
                🌡
                <p>Temp</p>
                <strong>{avgTemp}°C</strong>
              </div>

              <div className="stat-box">
                💧
                <p>pH</p>
                <strong>{avgPh}</strong>
              </div>

              <div className="stat-box">
                🌊
                <p>Turbidity</p>
                <strong>{avgTurb} NTU</strong>
              </div>
            </div>

            {/* TIP */}
            <div className="tip">💡 {getSuggestion()}</div>
          </div>
        </div>

        {/* 3 CARDS */}
        <div className="analytics-bottom">
          <div className="analytics-card">
            <h4>Temperature</h4>
            <p className="sub-text">Last {range} days trend</p>
            <div className="chart-wrapper">
              <Bar data={barStyle("Temp", "#0ea5e9", temp)} />
            </div>
          </div>

          <div className="analytics-card">
            <h4>Turbidity</h4>
            <p className="sub-text">Last {range} days trend</p>
            <div className="chart-wrapper">
              <Bar data={barStyle("Turbidity", "#8b5cf6", turbidity)} />
            </div>
          </div>

          <div className="analytics-card">
            <h4>pH</h4>
            <p className="sub-text">Last {range} days trend</p>
            <div className="chart-wrapper">
              <Bar data={barStyle("pH", "#22c55e", ph)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
