import axios from "axios";
import { loadGoogleMaps, isGoogleMapsAvailable } from "@/services/googleMapsLoader";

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

function formatGoogleShortName(placeOrResult) {
  const components = placeOrResult?.address_components;
  if (Array.isArray(components) && components.length > 0) {
    const getComp = (types) =>
      components.find((c) => types.some((t) => c.types?.includes(t)))?.long_name;
    const locality = getComp([
      "locality",
      "sublocality_level_1",
      "administrative_area_level_3",
      "administrative_area_level_2",
    ]);
    const state = getComp(["administrative_area_level_1"]);
    const parts = [locality, state].filter(Boolean);
    if (parts.length > 0) return parts.join(", ");
  }
  return (
    placeOrResult?.name ||
    placeOrResult?.formatted_address ||
    ""
  );
}

async function searchLocationsGoogle(query) {
  const ready = await loadGoogleMaps();
  if (!ready || !isGoogleMapsAvailable()) {
    throw new Error("Google Maps unavailable");
  }

  // Prefer PlacesService.textSearch if places library is loaded; fallback to Geocoder
  if (window.google?.maps?.places?.PlacesService) {
    return await new Promise((resolve, reject) => {
      const dummyDiv = document.createElement("div");
      const service = new window.google.maps.places.PlacesService(dummyDiv);
      service.textSearch({ query }, (results, status) => {
        const { PlacesServiceStatus } = window.google.maps.places;
        if (status === PlacesServiceStatus.OK && Array.isArray(results)) {
          resolve(
            results.slice(0, 6).map((item, idx) => ({
              id: String(item.place_id || `g-${idx}`),
              displayName:
                item.formatted_address
                  ? `${item.name ? `${item.name}, ` : ""}${item.formatted_address}`
                  : item.name || "",
              shortName: item.name || item.formatted_address || "",
              lat: item.geometry?.location?.lat(),
              lng: item.geometry?.location?.lng(),
            })).filter((r) => Number.isFinite(r.lat) && Number.isFinite(r.lng)),
          );
          return;
        }
        if (status === PlacesServiceStatus.ZERO_RESULTS) {
          resolve([]);
          return;
        }
        reject(new Error(`Google Places status: ${status}`));
      });
    });
  }

  return await new Promise((resolve, reject) => {
    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ address: query }, (results, status) => {
      if (status === "OK" && Array.isArray(results)) {
        resolve(
          results.slice(0, 6).map((item, idx) => ({
            id: String(item.place_id || `gc-${idx}`),
            displayName: item.formatted_address || "",
            shortName: formatGoogleShortName(item),
            lat: item.geometry?.location?.lat(),
            lng: item.geometry?.location?.lng(),
          })).filter((r) => Number.isFinite(r.lat) && Number.isFinite(r.lng)),
        );
        return;
      }
      if (status === "ZERO_RESULTS") {
        resolve([]);
        return;
      }
      reject(new Error(`Google Geocoder status: ${status}`));
    });
  });
}

async function searchLocationsOsm(query, { signal } = {}) {
  const response = await axios.get(`${NOMINATIM_BASE_URL}/search`, {
    params: {
      q: query,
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

async function reverseGeocodeGoogle(lat, lng) {
  const ready = await loadGoogleMaps();
  if (!ready || !isGoogleMapsAvailable()) {
    throw new Error("Google Maps unavailable");
  }

  return await new Promise((resolve, reject) => {
    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode(
      { location: { lat: Number(lat), lng: Number(lng) } },
      (results, status) => {
        if (status === "OK" && Array.isArray(results) && results[0]) {
          const top = results[0];
          resolve({
            address: top.formatted_address,
            shortName: formatGoogleShortName(top) || top.formatted_address,
            failed: false,
          });
          return;
        }
        reject(new Error(`Google reverse geocode status: ${status}`));
      },
    );
  });
}

/**
 * Provider-agnostic location search.
 * Primary: Google Maps (Places / Geocoder) when API key is configured and healthy.
 * Fallback: OpenStreetMap Nominatim.
 */
export async function searchLocations(query, { signal } = {}) {
  const trimmed = query?.trim();
  if (!trimmed || trimmed.length < 2) return [];

  try {
    const googleResults = await searchLocationsGoogle(trimmed);
    if (signal?.aborted) {
      throw new axios.Cancel("Operation canceled");
    }
    return googleResults;
  } catch (err) {
    if (axios.isCancel(err) || signal?.aborted) {
      throw err;
    }
  }

  return searchLocationsOsm(trimmed, { signal });
}

/**
 * Provider-agnostic reverse geocoding.
 * Primary: Google Maps Geocoder when API key is configured and healthy.
 * Fallback: OpenStreetMap Nominatim.
 */
export async function reverseGeocode(lat, lng, { signal } = {}) {
  try {
    const googleRes = await reverseGeocodeGoogle(lat, lng);
    if (signal?.aborted) {
      throw new axios.Cancel("Operation canceled");
    }
    return googleRes;
  } catch (err) {
    if (axios.isCancel(err) || signal?.aborted) {
      throw err;
    }
  }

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
