// kg CO2 per km for a car
// Calculation:: 19.6 lb CO2/gallon ÷ 20 miles/gallon, converted to kg/km = 0.276
const CAR_EMISSION = 0.276;

function estimateCo2Saved(soloKm, detourKm) {
  return Math.max(0, CAR_EMISSION * (soloKm - detourKm));
}