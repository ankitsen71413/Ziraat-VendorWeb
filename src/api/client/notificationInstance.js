import axios from "axios";
import { USE_MOCK_API } from "@/api/config/apiMode";
import { getItemFromLocalStorage } from "@/utils/localStorage";

// ─────────────────────────────────────────
// Axios Instance
// Base URL is configured via environment variable: NOTIFICATION_INSTANCE_URL
// ─────────────────────────────────────────
const notificationInstance = axios.create({
  baseURL: import.meta.env.VITE_NOTIFICATION_INSTANCE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ─────────────────────────────────────────
// Request Interceptor
// Handles mock mode blocking and Bearer token injection
// ─────────────────────────────────────────
notificationInstance.interceptors.request.use(
  (config) => {
    // Block all real API calls when mock mode is enabled
    if (USE_MOCK_API) {
      return Promise.reject({ mock: true, url: config.url });
    }

    // Inject Authorization header unless explicitly disabled (config.auth === false)
    if (config.auth !== false) {
      const token = getItemFromLocalStorage("vendor_token");
      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => Promise.reject(error),
);

export default notificationInstance;
