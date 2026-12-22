function distance(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}

function toMinutes(hhmm) {            // ex: "07:15" -> 435
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function findBestDriver(request, pool = drivers) {
  const pickup = areas.find(a => a.id === request.pickupId);
  const campus = campuses.find(c => c.id === request.campusId);

  let best = null;
  let bestScore = Infinity;

  for (const d of pool) {
    // time gap between the driver's departure and the wanted time
    const gap = Math.abs(toMinutes(d.departTime) - toMinutes(request.time));

    // 1. FILTER: skip drivers who don't fit
    if (d.campusId !== request.campusId) continue;
    if (d.seatsLeft <= 0) continue;
    if (gap > 30) continue;

    // 2. SCORE (lower is better)
    const detour = distance(d, pickup) + distance(pickup, campus) - distance(d, campus);
    const score = detour + gap / 10 + (5 - d.rating);

    // 3. KEEP THE LOWEST
    if (score < bestScore) {
      bestScore = score;
      best = { driver: d, gap: gap, detour: detour, score: score };
    }
  }
  return best;   // null = no match
}