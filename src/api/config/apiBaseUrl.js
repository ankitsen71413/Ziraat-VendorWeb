const configuredBaseUrl =
  import.meta.env.VITE_BASE_URL || import.meta.env.VITE_ZIRAAT_BASE_URL;

export const API_BASE_URL = configuredBaseUrl?.replace(/\/+$/, "");
