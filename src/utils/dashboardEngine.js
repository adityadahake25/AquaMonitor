// 🔥 AI INSIGHTS
export function generateInsights(latest) {
  const insights = [];

  if (latest.temp > 30) {
    insights.push({
      type: "warning",
      title: "High Temperature",
      desc: "Temperature is above optimal range",
    });
  }

  if (latest.turbidity > 20) {
    insights.push({
      type: "warning",
      title: "High Turbidity",
      desc: "Water clarity is poor, check filtration",
    });
  }

  if (latest.ph < 6.5) {
    insights.push({
      type: "danger",
      title: "Low pH",
      desc: "Water is too acidic for fish",
    });
  }

  if (
    latest.ph >= 6.5 &&
    latest.ph <= 8.5 &&
    latest.temp <= 30 &&
    latest.turbidity <= 20
  ) {
    insights.push({
      type: "good",
      title: "Water quality stable",
      desc: "All parameters are within safe range",
    });
  }

  return insights;
}

// 🔥 ALERTS
export function generateAlerts(latest) {
  const alerts = [];

  if (latest.turbidity > 20) {
    alerts.push({
      type: "warning",
      title: "Turbidity above threshold",
      value: `${latest.turbidity} NTU`,
    });
  }

  if (latest.temp > 30) {
    alerts.push({
      type: "warning",
      title: "High temperature",
      value: `${latest.temp}°C`,
    });
  }

  if (latest.ph < 6.5) {
    alerts.push({
      type: "danger",
      title: "Low pH detected",
      value: `${latest.ph}`,
    });
  }

  return alerts;
}

// 🔥 TIMELINE
export function generateTimeline(latest) {
  const timeline = [];

  timeline.push({
    title: "Sensor data updated",
    time: "just now",
  });

  if (latest.temp > 30) {
    timeline.push({
      title: "Temperature crossed safe limit",
      time: "now",
    });
  }

  if (latest.turbidity > 20) {
    timeline.push({
      title: "Turbidity spike detected",
      time: "now",
    });
  }

  return timeline;
}
