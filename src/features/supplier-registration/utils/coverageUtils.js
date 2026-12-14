const EARTH_RADIUS_KM = 6371;

const toRadians = (degrees) => (degrees * Math.PI) / 180;

/**
 * Computes great-circle distance in kilometres between two coordinates using the Haversine formula.
 */
export function calculateHaversineDistanceKm(lat1, lon1, lat2, lon2) {
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

/**
 * Checks whether a target coordinate falls within a single product delivery radius.
 */
export function isWithinProductDelivery(origin, target, productDeliveryRadiusKm) {
  if (!origin || !target || !(productDeliveryRadiusKm > 0)) return false;
  return (
    calculateHaversineDistanceKm(
      origin.lat,
      origin.lng,
      target.lat,
      target.lng
    ) <= productDeliveryRadiusKm
  );
}

/**
 * Checks whether a target coordinate falls within a single service coverage radius.
 */
export function isWithinServiceCoverage(origin, target, serviceCoverageRadiusKm) {
  if (!origin || !target || !(serviceCoverageRadiusKm > 0)) return false;
  return (
    calculateHaversineDistanceKm(
      origin.lat,
      origin.lng,
      target.lat,
      target.lng
    ) <= serviceCoverageRadiusKm
  );
}

/**
 * Evaluates multi-point product delivery eligibility; inactive points are excluded.
 */
export function isAnyPointEligibleForProductDelivery(points, target) {
  if (!Array.isArray(points) || !target) return false;
  return points.some(
    (p) =>
      p.isActive !== false &&
      isWithinProductDelivery(
        { lat: Number(p.originLatitude), lng: Number(p.originLongitude) },
        target,
        Number(p.productDeliveryRadiusKm)
      )
  );
}

/**
 * Evaluates multi-point service coverage eligibility; inactive points are excluded.
 */
export function isAnyPointEligibleForService(points, target) {
  if (!Array.isArray(points) || !target) return false;
  return points.some(
    (p) =>
      p.isActive !== false &&
      isWithinServiceCoverage(
        { lat: Number(p.originLatitude), lng: Number(p.originLongitude) },
        target,
        Number(p.serviceCoverageRadiusKm)
      )
  );
}

/**
 * Validates that a radius input is a positive finite number.
 */
export function validateRadius(value, label = "Radius") {
  if (value === "" || value === null || value === undefined) {
    return { valid: false, error: `${label} is required.` };
  }
  const num = Number(value);
  if (!Number.isFinite(num) || num <= 0) {
    return {
      valid: false,
      error: `${label} must be a positive number greater than 0.`,
    };
  }
  if (num > 10000) {
    return { valid: false, error: `${label} cannot exceed 10,000 km.` };
  }
  return { valid: true, numericValue: Number(num.toFixed(2)) };
}

export function formatCoordinates(lat, lng) {
  if (typeof lat !== "number" || typeof lng !== "number") return "";
  return `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
}
