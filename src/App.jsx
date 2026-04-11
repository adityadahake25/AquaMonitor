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
import SchemeDetails from "./page/SchemeDetails/SchemeDetails"; // ✅ NEW

import "./App.css";

import { db } from "./firebase";
import { ref, onValue } from "firebase/database";

export default function App() {
  const [latest, setLatest] = useState({});
  const [chartData, setChartData] = useState([]);
  const [page, setPage] = useState("dashboard");

  const [selectedScheme, setSelectedScheme] = useState(null); // ✅ NEW

  const calculateWQI = (temp, ph, turbidity) => {
    return Math.round((temp + ph * 10 + turbidity / 2) / 3);
  };

  useEffect(() => {
    const dataRef = ref(db, "aquaculture/data");

    const unsubscribe = onValue(dataRef, (snapshot) => {
      const data = snapshot.val();
      if (!data) return;

      const values = Object.values(data).sort((a, b) => a.time - b.time);

      const formatted = values.map((item) => ({
        temp: Number(item.temperature ?? 0),
        turbidity: Number(item.turbidity ?? 0),
        ph: Number(item.ph ?? 7),
        time: item.time ?? 0,
      }));

      setChartData(formatted);
      setLatest(formatted[formatted.length - 1] || {});
    });

    return () => unsubscribe();
  }, []);

  const wqi = calculateWQI(
    latest.temp || 0,
    latest.ph || 7,
    latest.turbidity || 0,
  );

  return (
    <div className="container">
      <Sidebar setPage={setPage} activePage={page} />

      <div className="main">
        {/* DASHBOARD */}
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
                <AISuggestions data={latest} />
              </div>
            </div>

            <div className="cards">
              <Card
                title="Temperature"
                value={latest.temp}
                unit="°C"
                dataKey="temp"
                chartData={chartData}
              />
              <Card
                title="Turbidity"
                value={latest.turbidity}
                unit="NTU"
                dataKey="turbidity"
                chartData={chartData}
              />
              <Card
                title="pH Level"
                value={latest.ph}
                unit="pH"
                dataKey="ph"
                chartData={chartData}
              />
            </div>

            <div className="main-charts">
              <Chart chartData={chartData} type="combined" />
            </div>

            <DashboardExtra />
          </>
        )}

        {/* ANALYTICS */}
        {page === "analytics" && <Analytics />}

        {/* FARMER SUPPORT (UPDATED) */}
        {page === "support" && (
          <FarmerSupport
            setPage={setPage} // ✅ NEW
            setSelectedScheme={setSelectedScheme} // ✅ NEW
          />
        )}

        {/* AI INSIGHTS */}
        {page === "ai" && (
          <AIInsights latest={latest} chartData={chartData} wqi={wqi} />
        )}

        {/* ✅ SCHEME DETAILS PAGE */}
        {page === "schemeDetails" && selectedScheme && (
          <SchemeDetails scheme={selectedScheme} setPage={setPage} />
        )}
      </div>
    </div>
  );
}
