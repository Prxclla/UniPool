// kg CO2 per km w placeholder values.
const EMISSION = { car: 0.17, motorbike: 0.08 };

// Assumption: you'd have travelled alone in the same vehicle type as the driver.
// Saved = your solo trip - the driver's extra detour for you.
function estimateCo2Saved(soloKm, detourKm, vehicle) {
  return Math.max(0, EMISSION[vehicle] * (soloKm - detourKm));
}