// 🧠 AI ENGINE (CORE LOGIC)

export const generateAIInsights = (data, chartData, wqi) => {
  const { temp, ph, turbidity } = data;

  let messages = [];
  let risks = [];
  let explanations = [];

  // 🔹 1. SMART RECOMMENDATION
  if (ph < 6.5) {
    messages.push(
      "Water is slightly acidic which may stress fish. Gradually add lime to balance pH.",
    );
    explanations.push(
      "Low pH may be caused by organic waste accumulation or overfeeding.",
    );
  }

  if (ph > 8.5) {
    messages.push(
      "Water is alkaline which may affect fish metabolism. Add fresh water.",
    );
  }

  if (temp > 30) {
    messages.push(
      "Temperature is higher than optimal, reducing oxygen levels. Increase aeration.",
    );
  }

  if (turbidity > 20) {
    messages.push(
      "Water clarity is poor. Reduce feeding and improve filtration.",
    );
  }

  // 🔹 2. RISK DETECTION
  if (temp > 30 && ph < 6.5) {
    risks.push(
      "High temperature combined with low pH may cause severe fish stress.",
    );
  }

  if (turbidity > 25 && temp > 30) {
    risks.push("High turbidity and temperature may reduce dissolved oxygen.");
  }

  // 🔹 3. PREDICTION (TREND)
  let prediction = "Stable conditions expected.";

  if (chartData.length >= 5) {
    const last = chartData.slice(-5);
    const trend = last[last.length - 1].temp - last[0].temp;

    if (trend > 1) {
      prediction =
        "Temperature is rising and may increase further in next few hours.";
    } else if (trend < -1) {
      prediction = "Temperature is decreasing and may drop further.";
    }
  }

  // 🔹 4. SUMMARY
  const summary = `Water quality is ${
    wqi >= 75 ? "good and stable" : wqi >= 50 ? "moderate" : "poor"
  }. Current temp ${temp}°C, pH ${ph}, turbidity ${turbidity} NTU.`;

  // 🔹 DEFAULT
  if (messages.length === 0) {
    messages.push(
      "All parameters are within optimal range. Maintain current conditions.",
    );
  }

  if (risks.length === 0) {
    risks.push("No major risks detected.");
  }

  if (explanations.length === 0) {
    explanations.push("Water conditions are stable with no abnormal causes.");
  }

  return { messages, risks, prediction, explanations, summary };
};
