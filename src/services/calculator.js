export function calculateDosage(volume, feed) {
  const carbon = (feed * 0.6).toFixed(2);
  const probiotic = (volume / 1000).toFixed(2);

  return {
    carbon,
    probiotic,
  };
}