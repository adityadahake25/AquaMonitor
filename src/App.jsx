import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import Card from "./components/Card/Card";
import Chart from "./components/Chart/Chart";
import WQIGauge from "./components/WQIGauge/WQIGauge";
import DashboardExtra from "./components/DashboardExtra/DashboardExtra";
import AISuggestions from "./components/AISuggestions/AISuggestions";

import Analytics from "./page/Analytics/Analytics";
import FarmerSupport from "./page/FarmerSupport/FarmerSupport";
import AIInsights from "./page/AIInsights/AIInsights";
import SchemeDetails from "./page/SchemeDetails/SchemeDetails";
import Alerts from "./page/Alerts/Alerts";
import Settings from "./page/Settings/Settings"; // ✅ ADDED

import "./App.css";

import { db } from "./firebase";
import { ref, onChildAdded, query, limitToLast } from "firebase/database";

/* 🔥 WQI */
const calculateWQI = (temp, ph, turbidity) => {
  const tempScore = Math.max(0, 100 - Math.abs(temp - 27) * 5);
  const phScore = Math.max(0, 100 - Math.abs(ph - 7.5) * 20);
  const turbScore = Math.max(0, 100 - turbidity * 2);

  return Math.round(tempScore * 0.3 + phScore * 0.3 + turbScore * 0.4);
};

/* 🔥 SENSOR VALIDATION */
const sanitize = (data) => {
  return {
    temp: data.temp >= 0 && data.temp <= 50 ? data.temp : 0,
    turbidity:
      data.turbidity >= 0 && data.turbidity <= 1000 ? data.turbidity : 0,
    ph: data.ph >= 0 && data.ph <= 14 ? data.ph : 7,
    time: data.time,
  };
};

export default function App() {
  const [latest, setLatest] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [page, setPage] = useState("dashboard");
  const [selectedScheme, setSelectedScheme] = useState(null);

  useEffect(() => {
    const dataQuery = query(ref(db, "aquaculture/data"), limitToLast(50));

    const unsubscribe = onChildAdded(dataQuery, (snapshot) => {
      const item = snapshot.val();
      if (!item) return;

      const raw = {
        temp: Number(item.temperature ?? 0),
        turbidity: Number(item.turbidity ?? 0),
        ph: Number(item.ph ?? 7),
        time: Number(item.time ?? Date.now()),
      };

      const newData = sanitize(raw);

      setChartData((prev) => {
        const updated = [...prev, newData];
        if (updated.length > 50) updated.shift();
        return updated;
      });

      setLatest(newData);
    });

    return () => unsubscribe();
  }, []);

  const displayData = latest;

  const wqi = calculateWQI(
    displayData?.temp ?? 0,
    displayData?.ph ?? 7,
    displayData?.turbidity ?? 0,
  );

  return (
    <div className="container">
      <Sidebar
        setPage={setPage}
        activePage={page}
        alertCount={
          displayData
            ? (displayData.temp > 30 ? 1 : 0) +
              (displayData.turbidity > 20 ? 1 : 0) +
              (displayData.ph < 6.5 || displayData.ph > 8.5 ? 1 : 0)
            : 0
        }
      />

      <div className="main">
        {/* ================= DASHBOARD ================= */}
        {page === "dashboard" && (
          <>
            <div className="header">
              <h2>Aqua Monitor Dashboard</h2>
              <p>Real-time smart aquaculture monitoring</p>
            </div>

            <div className="top-section">
              <div className="left">
                <WQIGauge value={wqi} />
              </div>

              <div className="right">
                <AISuggestions data={displayData} />
              </div>
            </div>

            <div className="cards">
              <Card
                title="Temperature"
                value={displayData?.temp?.toFixed(2) ?? "--"}
                unit="°C"
                dataKey="temp"
                chartData={chartData}
              />

              <Card
                title="Turbidity"
                value={displayData?.turbidity?.toFixed(1) ?? "--"}
                unit="NTU"
                dataKey="turbidity"
                chartData={chartData}
              />

              <Card
                title="pH Level"
                value={displayData?.ph?.toFixed(2) ?? "--"}
                unit="pH"
                dataKey="ph"
                chartData={chartData}
              />
            </div>

            <div className="main-charts">
              <Chart chartData={chartData} />
            </div>

            <DashboardExtra latest={displayData} chartData={chartData} />
          </>
        )}
        {/* ================= SETTINGS ================= */}
        {page === "settings" && <Settings />} {/* ✅ ADDED */}
        {/* ================= OTHER PAGES ================= */}
        {page === "analytics" && <Analytics />}
        {page === "alerts" && <Alerts latest={latest} />}
        {page === "support" && (
          <FarmerSupport
            setPage={setPage}
            setSelectedScheme={setSelectedScheme}
          />
        )}
        {page === "ai" && (
          <AIInsights latest={latest} chartData={chartData} wqi={wqi} />
        )}
        {page === "schemeDetails" && selectedScheme && (
          <SchemeDetails scheme={selectedScheme} setPage={setPage} />
        )}
      </div>
    </div>
  );
}
