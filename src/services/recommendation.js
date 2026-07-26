import { calculateWaterQualityScore } from "./analyzer";

export function getRecommendations(log) {
  const analysis = calculateWaterQualityScore(log);

  const recommendations = [];

  // Temperature
  if (analysis.temperature.status === "Warning") {
    recommendations.push({
      type: "warning",
      title: "Temperature",
      message:
        "Water temperature is outside the optimal range. Reduce feeding slightly and monitor fish behaviour.",
    });
  }

  if (analysis.temperature.status === "Critical") {
    recommendations.push({
      type: "error",
      title: "Temperature",
      message:
        "Critical temperature detected. Increase aeration immediately and consider partial water exchange.",
    });
  }

  // pH
  if (analysis.ph.status === "Warning") {
    recommendations.push({
      type: "warning",
      title: "pH",
      message:
        "Adjust pH gradually. Avoid sudden changes that may stress fish.",
    });
  }

  if (analysis.ph.status === "Critical") {
    recommendations.push({
      type: "error",
      title: "pH",
      message:
        "Correct pH immediately using appropriate buffering materials.",
    });
  }

  // Dissolved Oxygen
  if (analysis.oxygen.status === "Warning") {
    recommendations.push({
      type: "warning",
      title: "Dissolved Oxygen",
      message:
        "Increase aeration and avoid overfeeding until oxygen improves.",
    });
  }

  if (analysis.oxygen.status === "Critical") {
    recommendations.push({
      type: "error",
      title: "Dissolved Oxygen",
      message:
        "Turn on all available aerators immediately and stop feeding temporarily.",
    });
  }

  // Ammonia
  if (analysis.ammonia.status === "Warning") {
    recommendations.push({
      type: "warning",
      title: "Ammonia",
      message:
        "Reduce feed by 10–20%, add probiotics, and monitor TAN daily.",
    });
  }

  if (analysis.ammonia.status === "Critical") {
    recommendations.push({
      type: "error",
      title: "Ammonia",
      message:
        "Carry out a partial water exchange and add nitrifying bacteria as soon as possible.",
    });
  }

  // Nitrite
  if (analysis.nitrite.status === "Warning") {
    recommendations.push({
      type: "warning",
      title: "Nitrite",
      message:
        "Increase aeration and monitor nitrite over the next 24 hours.",
    });
  }

  if (analysis.nitrite.status === "Critical") {
    recommendations.push({
      type: "error",
      title: "Nitrite",
      message:
        "Perform a water exchange immediately and consider salt treatment where appropriate.",
    });
  }

  // Biofloc-specific advice
  if (Number(log.ammonia) > 0.5 || Number(log.nitrite) > 1) {
    recommendations.push({
      type: "info",
      title: "Biofloc Management",
      message:
        "Increase carbon input gradually to support beneficial bacteria and stabilise the C:N ratio.",
    });
  }

  if (Number(log.dissolvedOxygen) < 5) {
    recommendations.push({
      type: "info",
      title: "Aeration",
      message:
        "Keep aerators running continuously until dissolved oxygen exceeds 5 mg/L.",
    });
  }

  if (recommendations.length === 0) {
    recommendations.push({
      type: "success",
      title: "Excellent",
      message:
        "Water quality is within the recommended range. Continue routine monitoring and maintain current management practices.",
    });
  }

  return recommendations;
}