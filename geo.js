// ============================================================
// geo.js — Funções geoespaciais em JavaScript puro
// ============================================================

/**
 * Distância em km entre dois pontos usando fórmula Haversine
 */
function haversineDistance([lon1, lat1], [lon2, lat2]) {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function toRad(deg) {
  return (deg * Math.PI) / 180;
}

/**
 * Verifica se um ponto [lon, lat] está dentro de um polígono (array de anéis)
 * Algoritmo ray-casting
 */
function pointInPolygon([lon, lat], ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    const intersect =
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

/**
 * Verifica se um ponto está dentro de um MultiPolygon GeoJSON
 */
function pointInMultiPolygon(point, multiPolygon) {
  for (const polygon of multiPolygon.coordinates) {
    // polygon[0] é o anel externo
    if (pointInPolygon(point, polygon[0])) {
      return true;
    }
  }
  return false;
}

module.exports = { haversineDistance, pointInMultiPolygon };
