// 🔥 GENERATE ALERTS FROM SENSOR DATA
export function generateAlerts(latest) {
  const alerts = [];

  const now = new Date();

  if (latest.temp > 30) {
    alerts.push({
      id: Date.now() + 1,
      type: "warning",
      title: "High Temperature",
      message: `Temperature is ${latest.temp}°C`,
      time: now,
    });
  }

  if (latest.turbidity > 20) {
    alerts.push({
      id: Date.now() + 2,
      type: "critical",
      title: "High Turbidity",
      message: `Turbidity is ${latest.turbidity} NTU`,
      time: now,
    });
  }

  if (latest.ph < 6.5) {
    alerts.push({
      id: Date.now() + 3,
      type: "critical",
      title: "Low pH Level",
      message: `pH dropped to ${latest.ph}`,
      time: now,
    });
  }

  return alerts;
}
