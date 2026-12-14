import axios from "axios";

const NOMINATIM_BASE_URL = "https://nominatim.openstreetmap.org";

function formatShortName(item) {
  const addr = item?.address;
  if (!addr) return item?.display_name || "";
  const parts = [
    addr.city || addr.town || addr.village || addr.suburb || addr.county,
    addr.state,
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(", ") : item?.display_name || "";
}

/**
 * Provider-agnostic location search. Currently backed by OpenStreetMap Nominatim.
 */
export async function searchLocations(query, { signal } = {}) {
  const trimmed = query?.trim();
  if (!trimmed || trimmed.length < 2) return [];

  const response = await axios.get(`${NOMINATIM_BASE_URL}/search`, {
    params: {
      q: trimmed,
      format: "json",
      addressdetails: 1,
      limit: 6,
    },
    headers: {
      Accept: "application/json",
    },
    signal,
    timeout: 8000,
  });

  const results = Array.isArray(response.data) ? response.data : [];
  return results.map((item) => ({
    id: String(item.place_id),
    displayName: item.display_name,
    shortName: formatShortName(item),
    lat: parseFloat(item.lat),
    lng: parseFloat(item.lon),
  }));
}

/**
 * Provider-agnostic reverse geocoding. Currently backed by OpenStreetMap Nominatim.
 */
export async function reverseGeocode(lat, lng, { signal } = {}) {
  try {
    const response = await axios.get(`${NOMINATIM_BASE_URL}/reverse`, {
      params: {
        lat,
        lon: lng,
        format: "json",
        addressdetails: 1,
      },
      headers: {
        Accept: "application/json",
      },
      signal,
      timeout: 8000,
    });

    const data = response.data;
    if (data?.display_name) {
      return {
        address: data.display_name,
        shortName: formatShortName(data) || data.display_name,
        failed: false,
      };
    }
  } catch (err) {
    if (axios.isCancel(err)) {
      throw err;
    }
  }

  const fallback = `Lat ${Number(lat).toFixed(5)}, Lng ${Number(lng).toFixed(5)}`;
  return {
    address: fallback,
    shortName: fallback,
    failed: true,
  };
}
