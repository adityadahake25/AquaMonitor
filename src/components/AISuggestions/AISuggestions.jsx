import { useState } from "react";
import "./AISuggestions.css";
import {
  AlertTriangle,
  CheckCircle,
  Thermometer,
  Droplets,
  Lightbulb,
  ChevronDown,
} from "lucide-react";

export default function AISuggestions({ data }) {
  if (!data) return null;

  const { ph, temp, turbidity } = data;
  const [showMore, setShowMore] = useState(false);

  const cards = [];

  // 🔴 LOW PH
  if (ph < 6.5) {
    cards.push({
      type: "danger",
      priority: 3,
      icon: <AlertTriangle />,
      title: "Low pH Detected",
      value: `pH: ${ph}`,
      desc: "Water is too acidic for fish health.",
      action: "Add lime to increase pH level.",
      tip: "Ideal pH range is 6.5 – 8.5",
    });
  }

  // 🟡 HIGH PH
  if (ph > 8.5) {
    cards.push({
      type: "warning",
      priority: 2,
      icon: <AlertTriangle />,
      title: "High pH Level",
      value: `pH: ${ph}`,
      desc: "Water is too alkaline.",
      action: "Add fresh water or buffering agents.",
      tip: "Maintain pH between 6.5 – 8.5",
    });
  }

  // 🌡 HIGH TEMP
  if (temp > 30) {
    cards.push({
      type: "warning",
      priority: 2,
      icon: <Thermometer />,
      title: "High Temperature",
      value: `Temp: ${temp}°C`,
      desc: "Water temperature is above optimal range.",
      action: "Increase aeration and provide shade.",
      tip: "Optimal temperature: 24–30°C",
    });
  }

  // 🌊 HIGH TURBIDITY
  if (turbidity > 20) {
    cards.push({
      type: "warning",
      priority: 1,
      icon: <Droplets />,
      title: "High Turbidity",
      value: `Turbidity: ${turbidity} NTU`,
      desc: "Water clarity is poor, which may affect fish.",
      action: "Check filtration and reduce feeding.",
      tip: "Keep turbidity below 20 NTU",
    });
  }

  // ✅ GOOD STATE
  if (cards.length === 0) {
    cards.push({
      type: "good",
      priority: 0,
      icon: <CheckCircle />,
      title: "All Parameters Optimal",
      value: "",
      desc: "All water parameters are within ideal range.",
      action: "Keep monitoring regularly.",
      tip: "Maintain stable environment for fish growth.",
    });
  }

  // 🔥 SORT BY PRIORITY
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

      {/* MAIN GRID */}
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

      {/* MORE SECTION */}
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
