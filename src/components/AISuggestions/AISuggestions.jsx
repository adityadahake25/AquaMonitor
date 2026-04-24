import { useState } from "react";
import "./AISuggestions.css";
import {
  AlertTriangle,
  CheckCircle,
  Thermometer,
  Droplets,
  Lightbulb,
  ChevronDown,
  TrendingUp,
  Activity,
} from "lucide-react";

/* 🔥 WQI CALCULATION */
const calculateWQI = (temp, ph, turbidity) => {
  const tempScore = Math.max(0, 100 - Math.abs(temp - 27) * 5);
  const phScore = Math.max(0, 100 - Math.abs(ph - 7.5) * 20);
  const turbScore = Math.max(0, 100 - turbidity * 2);

  return Math.round(tempScore * 0.3 + phScore * 0.3 + turbScore * 0.4);
};

export default function AISuggestions({ data }) {
  if (!data) return null;

  const { ph, temp, turbidity } = data;
  const [showMore, setShowMore] = useState(false);

  const wqi = calculateWQI(temp, ph, turbidity);

  const cards = [];

  /* 🔥 WQI BASED LOGIC */

  if (wqi >= 80) {
    cards.push({
      type: "good",
      priority: 4,
      icon: <TrendingUp />,
      title: "Excellent Water Quality",
      value: `WQI: ${wqi}`,
      desc: "Water conditions are ideal for fish growth.",
      action: "Maintain current conditions.",
      tip: "Continue regular monitoring.",
    });
  } else if (wqi >= 60) {
    cards.push({
      type: "warning",
      priority: 3,
      icon: <Activity />,
      title: "Moderate Water Quality",
      value: `WQI: ${wqi}`,
      desc: "Water quality is acceptable but needs monitoring.",
      action: "Slightly adjust feeding and aeration.",
      tip: "Prevent further degradation.",
    });
  } else {
    cards.push({
      type: "danger",
      priority: 5,
      icon: <AlertTriangle />,
      title: "Poor Water Quality",
      value: `WQI: ${wqi}`,
      desc: "Water is unsafe for aquatic life.",
      action: "Immediate corrective actions required.",
      tip: "Check filtration, oxygen, and pH urgently.",
    });
  }

  /* 🔴 LOW PH */
  if (ph < 6.5) {
    cards.push({
      type: "danger",
      priority: 4,
      icon: <AlertTriangle />,
      title: "Low pH Detected",
      value: `pH: ${ph}`,
      desc: "Water is too acidic for fish health.",
      action: "Add lime to increase pH level.",
      tip: "Ideal pH range is 6.5 – 8.5",
    });
  } else if (ph > 8.5) {

  /* 🟡 HIGH PH */
    cards.push({
      type: "warning",
      priority: 3,
      icon: <AlertTriangle />,
      title: "High pH Level",
      value: `pH: ${ph}`,
      desc: "Water is too alkaline.",
      action: "Add fresh water or buffering agents.",
      tip: "Maintain pH between 6.5 – 8.5",
    });
  } else {

  /* 🟢 GOOD PH */
    cards.push({
      type: "good",
      priority: 1,
      icon: <CheckCircle />,
      title: "pH Level Stable",
      value: `pH: ${ph}`,
      desc: "pH is within optimal range.",
      action: "No action required.",
      tip: "Maintain current balance.",
    });
  }

  /* 🌡 TEMPERATURE */
  if (temp > 30) {
    cards.push({
      type: "warning",
      priority: 3,
      icon: <Thermometer />,
      title: "High Temperature",
      value: `Temp: ${temp}°C`,
      desc: "Temperature above optimal range.",
      action: "Increase aeration & provide shade.",
      tip: "Optimal: 24–30°C",
    });
  } else if (temp >= 24 && temp <= 30) {
    cards.push({
      type: "good",
      priority: 1,
      icon: <CheckCircle />,
      title: "Temperature Optimal",
      value: `Temp: ${temp}°C`,
      desc: "Temperature is ideal for fish.",
      action: "Maintain current setup.",
      tip: "Stable temperature improves growth.",
    });
  }

  /* 🌊 TURBIDITY */
  if (turbidity > 20) {
    cards.push({
      type: "warning",
      priority: 2,
      icon: <Droplets />,
      title: "High Turbidity",
      value: `Turbidity: ${turbidity}`,
      desc: "Water clarity is poor.",
      action: "Improve filtration & reduce feed.",
      tip: "Keep below 20 NTU",
    });
  } else {
    cards.push({
      type: "good",
      priority: 1,
      icon: <CheckCircle />,
      title: "Water Clear",
      value: `Turbidity: ${turbidity}`,
      desc: "Water clarity is good.",
      action: "No action required.",
      tip: "Clear water supports fish health.",
    });
  }

  /* 🔥 SORT */
  const sorted = cards.sort((a, b) => b.priority - a.priority);

  const mainCards = sorted.slice(0, 2);
  const extraCards = sorted.slice(2);

  return (
    <div className="ai-container">
      {/* HEADER */}
      <div className="ai-header">
        <h2>Smart Suggestions</h2>
        <p>
          <Lightbulb size={16} /> AI-based recommendations for better fish
          health
        </p>
      </div>

      <div className="divider-main"></div>

      {/* MAIN CARDS */}
      <div className="ai-grid">
        {mainCards.map((c, i) => (
          <div key={i} className={`ai-card ${c.type}`}>
            <div className="card-top">
              <div className="icon">{c.icon}</div>
              <div>
                <h3>{c.title}</h3>
                {c.value && <p className="value">{c.value}</p>}
              </div>
            </div>

            <div className="divider"></div>

            <p className="desc">{c.desc}</p>

            <div className="action">
              <strong>Suggested Action:</strong> {c.action}
            </div>

            <div className="tip">💡 Tip: {c.tip}</div>
          </div>
        ))}
      </div>

      {/* MORE */}
      {extraCards.length > 0 && (
        <div className="more-section">
          <button onClick={() => setShowMore(!showMore)}>
            {showMore ? "Hide Details" : "View More Insights"}
            <ChevronDown size={16} />
          </button>

          {showMore && (
            <div className="extra-list">
              {extraCards.map((c, i) => (
                <div key={i} className="extra-item">
                  {c.icon}
                  <span>{c.title}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
