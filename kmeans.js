// kmeans.js
function average(nums) {
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

function nearestCentroid(p, centroids) {
  let best = 0;
  for (let c = 1; c < centroids.length; c++) {
    if (distance(p, centroids[c]) < distance(p, centroids[best])) best = c;
  }
  return best;
}

function kmeans(points, k) {
  // Step 1: starting centres (first point, then the farthest from those chosen)
  const centroids = [{ x: points[0].x, y: points[0].y }];
  while (centroids.length < k) {
    let far = null, farDist = -1;
    for (const p of points) {
      const nearest = Math.min(...centroids.map(c => distance(p, c)));
      if (nearest > farDist) { farDist = nearest; far = p; }
    }
    centroids.push({ x: far.x, y: far.y });
  }

  let labels = [];
  for (let round = 0; round < 20; round++) {
    // Step 2: assign every point to its nearest centre
    const newLabels = points.map(p => nearestCentroid(p, centroids));
    if (round > 0 && newLabels.every((l, i) => l === labels[i])) break;  // nothing changed: done
    labels = newLabels;

    // Step 3: move each centre to the average of its points
    for (let c = 0; c < k; c++) {
      const members = points.filter((_, i) => labels[i] === c);
      if (members.length > 0) {
        centroids[c] = { x: average(members.map(m => m.x)), y: average(members.map(m => m.y)) };
      }
    }
  }
  return { centroids, labels };
}

// Run once on page load: group the drivers into 3 piles
const clustering = kmeans(drivers, 3);
drivers.forEach((d, i) => { d.cluster = clustering.labels[i]; });

// Which pile is closest to this pickup area?
function driversNearPickup(pickupId) {
  const pickup = areas.find(a => a.id === pickupId);
  const c = nearestCentroid(pickup, clustering.centroids);
  return { cluster: c, pool: drivers.filter(d => d.cluster === c) };
}