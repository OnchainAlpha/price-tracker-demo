"use strict";
function priceHistory(basis = "pack", threshold = 10) {
  if (
    !["pack", "unit"].includes(basis) ||
    !Number.isInteger(threshold) ||
    threshold < 1 ||
    threshold > 100
  )
    throw new Error("Choose a price basis and a threshold from 1 to 100");
  // The sample stores prices as cents. Each pack divides into whole cents per sachet.
  const history = [
    [8, 1000],
    [8, 960],
    [10, 1200],
    [10, 1350],
    [8, 1200],
    [12, 1500],
  ];
  const weeks = [];
  for (const [size, cents] of history) {
    const value = basis === "unit" ? cents / size : cents;
    const previous = weeks.at(-1)?.value;
    const delta = previous === undefined ? null : value - previous;
    const percent = delta === null ? null : (delta / previous) * 100;
    const alert = delta !== null && 100 * Math.abs(delta) >= threshold * previous;
    weeks.push({ week: weeks.length + 1, size, cents, value, percent, alert });
  }
  return { weeks, alerts: weeks.filter((row) => row.alert) };
}
if (typeof module !== "undefined") module.exports = { priceHistory };
