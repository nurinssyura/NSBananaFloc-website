// Temperature
function analyseTemperature(temp) {
  temp = Number(temp);

  if (temp >= 27 && temp <= 30) {
    return {
      status: "Excellent",
      color: "success",
      score: 20,
      recommendation: "Temperature is within the ideal range.",
    };
  }

  if ((temp >= 25 && temp < 27) || (temp > 30 && temp <= 32)) {
    return {
      status: "Good",
      color: "info",
      score: 16,
      recommendation: "Monitor temperature regularly.",
    };
  }

  if ((temp >= 23 && temp < 25) || (temp > 32 && temp <= 34)) {
    return {
      status: "Warning",
      color: "warning",
      score: 10,
      recommendation: "Reduce feeding and improve water circulation.",
    };
  }

  return {
    status: "Critical",
    color: "error",
    score: 5,
    recommendation: "Immediate corrective action is required.",
  };
}

// pH
function analysePH(ph) {
  ph = Number(ph);

  if (ph >= 7.0 && ph <= 8.0) {
    return {
      status: "Excellent",
      color: "success",
      score: 20,
      recommendation: "pH is ideal.",
    };
  }

  if ((ph >= 6.5 && ph < 7.0) || (ph > 8.0 && ph <= 8.5)) {
    return {
      status: "Good",
      color: "info",
      score: 16,
      recommendation: "Continue monitoring pH.",
    };
  }

  if ((ph >= 6.0 && ph < 6.5) || (ph > 8.5 && ph <= 9.0)) {
    return {
      status: "Warning",
      color: "warning",
      score: 10,
      recommendation: "Adjust pH gradually.",
    };
  }

  return {
    status: "Critical",
    color: "error",
    score: 5,
    recommendation: "Correct pH immediately.",
  };
}

// Dissolved Oxygen
function analyseDO(doValue) {
  doValue = Number(doValue);

  if (doValue >= 6) {
    return {
      status: "Excellent",
      color: "success",
      score: 20,
      recommendation: "Dissolved oxygen is excellent.",
    };
  }

  if (doValue >= 5) {
    return {
      status: "Good",
      color: "info",
      score: 16,
      recommendation: "Oxygen level is acceptable.",
    };
  }

  if (doValue >= 3) {
    return {
      status: "Warning",
      color: "warning",
      score: 10,
      recommendation: "Increase aeration.",
    };
  }

  return {
    status: "Critical",
    color: "error",
    score: 5,
    recommendation: "Turn on aerators immediately.",
  };
}

// Ammonia
function analyseAmmonia(ammonia) {
  ammonia = Number(ammonia);

  if (ammonia <= 0.25) {
    return {
      status: "Excellent",
      color: "success",
      score: 20,
      recommendation: "Ammonia is safe.",
    };
  }

  if (ammonia <= 0.5) {
    return {
      status: "Good",
      color: "info",
      score: 16,
      recommendation: "Continue monitoring ammonia.",
    };
  }

  if (ammonia <= 1) {
    return {
      status: "Warning",
      color: "warning",
      score: 10,
      recommendation: "Reduce feeding and add probiotics.",
    };
  }

  return {
    status: "Critical",
    color: "error",
    score: 5,
    recommendation: "High ammonia detected. Immediate action required.",
  };
}

// Nitrite
function analyseNitrite(nitrite) {
  nitrite = Number(nitrite);

  if (nitrite <= 0.5) {
    return {
      status: "Excellent",
      color: "success",
      score: 20,
      recommendation: "Nitrite is within the safe range.",
    };
  }

  if (nitrite <= 1) {
    return {
      status: "Good",
      color: "info",
      score: 16,
      recommendation: "Monitor nitrite regularly.",
    };
  }

  if (nitrite <= 2) {
    return {
      status: "Warning",
      color: "warning",
      score: 10,
      recommendation: "Increase water exchange and monitor fish.",
    };
  }

  return {
    status: "Critical",
    color: "error",
    score: 5,
    recommendation: "Dangerously high nitrite. Take immediate corrective action.",
  };
}

// Overall Analysis
export function calculateWaterQualityScore(log) {
  const temperature = analyseTemperature(log.temperature);
  const ph = analysePH(log.ph);
  const oxygen = analyseDO(log.dissolvedOxygen);
  const ammonia = analyseAmmonia(log.ammonia);
  const nitrite = analyseNitrite(log.nitrite);

  const score =
    temperature.score +
    ph.score +
    oxygen.score +
    ammonia.score +
    nitrite.score;

  return {
    score,
    temperature,
    ph,
    oxygen,
    ammonia,
    nitrite,
  };
}