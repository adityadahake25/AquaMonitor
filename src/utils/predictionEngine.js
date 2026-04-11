const calculateWQI = (t, p, turb) => {
  return Math.round((t + p * 10 + turb / 2) / 3);
};

export const generatePredictionData = (chartData, steps = 6) => {
  if (chartData.length < 2) return [];

  const last = chartData.slice(-5);

  const getTrend = (key) => {
    let diff = 0;
    for (let i = 1; i < last.length; i++) {
      diff += last[i][key] - last[i - 1][key];
    }
    return diff / (last.length - 1);
  };

  const tempTrend = getTrend("temp");
  const phTrend = getTrend("ph");
  const turbTrend = getTrend("turbidity");

  let lastPoint = last[last.length - 1];

  const predictions = [];

  for (let i = 1; i <= steps; i++) {
    const nextTime = new Date(Date.now() + i * 60000); // +1 min step

    lastPoint = {
      temp: lastPoint.temp + tempTrend,
      ph: lastPoint.ph + phTrend,
      turbidity: lastPoint.turbidity + turbTrend,
      time: nextTime.toLocaleTimeString(),
    };

    predictions.push({
      ...lastPoint,
      wqi: calculateWQI(lastPoint.temp, lastPoint.ph, lastPoint.turbidity),
      predicted: true,
    });
  }

  return predictions;
};
