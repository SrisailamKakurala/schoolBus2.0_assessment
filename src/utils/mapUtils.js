/**
 * Converts route data into Leaflet-compatible [lat, lng] pairs
 * @param {Array} route - Array of points with latitude & longitude
 * @returns {Array<[number, number]>}
 */
export function toLatLngArray(route) {
  if (!Array.isArray(route)) return [];
  return route.map((p) => [p.latitude, p.longitude]);
}

/**
 * Haversine distance (meters) between two GPS points
 */
export function haversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371e3;
  const toRad = (d) => (d * Math.PI) / 180;

  const φ1 = toRad(lat1);
  const φ2 = toRad(lat2);
  const Δφ = toRad(lat2 - lat1);
  const Δλ = toRad(lon2 - lon1);

  const a =
    Math.sin(Δφ / 2) ** 2 +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Get map bounds for a route (southwest, northeast)
 * @returns {[[number, number],[number, number]] | null}
 */
export function getBoundsForRoute(route) {
  if (!Array.isArray(route) || route.length === 0) return null;

  let minLat = Infinity,
    minLng = Infinity,
    maxLat = -Infinity,
    maxLng = -Infinity;

  route.forEach((p) => {
    if (typeof p.latitude !== 'number' || typeof p.longitude !== 'number') return;
    if (p.latitude < minLat) minLat = p.latitude;
    if (p.latitude > maxLat) maxLat = p.latitude;
    if (p.longitude < minLng) minLng = p.longitude;
    if (p.longitude > maxLng) maxLng = p.longitude;
  });

  return [
    [minLat, minLng],
    [maxLat, maxLng],
  ];
}

/**
 * Bearing (degrees 0..360) from point A to B
 * Formula: https://www.movable-type.co.uk/scripts/latlong.html
 */
export function bearingBetween(lat1, lon1, lat2, lon2) {
  const toRad = (d) => (d * Math.PI) / 180;
  const toDeg = (r) => (r * 180) / Math.PI;

  const φ1 = toRad(lat1);
  const φ2 = toRad(lat2);
  const λ1 = toRad(lon1);
  const λ2 = toRad(lon2);
  const y = Math.sin(λ2 - λ1) * Math.cos(φ2);
  const x =
    Math.cos(φ1) * Math.sin(φ2) -
    Math.sin(φ1) * Math.cos(φ2) * Math.cos(λ2 - λ1);
  const θ = Math.atan2(y, x);
  const deg = (toDeg(θ) + 360) % 360;
  return deg; // 0 = North, 90 = East
}