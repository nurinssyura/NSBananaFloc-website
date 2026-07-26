export function calculateCarbon(feedKg, protein, cn, carbonPercent) {
  const nitrogen = feedKg * (protein / 100) * 0.16;

  const carbonNeeded = nitrogen * cn;

  const carbonSource =
    carbonNeeded / (carbonPercent / 100);

  return carbonSource.toFixed(2);
}