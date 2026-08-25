import axios from "axios";
import { USE_MOCK_API } from "@/api/config/apiMode";
import {
  getItemFromLocalStorage,
  removeItemFromLocalStorage,
} from "@/utils/localStorage";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_ZIRAAT_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    if (USE_MOCK_API) {
      return Promise.reject({ mock: true, url: config.url });
    }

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

// 🔽 New response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Ignore our own mock-mode rejection, it's not a real request
    if (error?.mock) {
      return Promise.reject(error);
    }

    const status = error?.response?.status;

    // Avoid redirect loop if we're already on /login
    const isAlreadyOnLogin = window.location.pathname === "/login";

    const shouldRedirect =
      status === 401 || // token missing/expired/invalid
      !error?.response; // ⬅️ uncomment logic below if you want ANY failed call (incl. network errors, 500s, etc.) to redirect too

    // If you truly want EVERY failed API call (any status, any error) to redirect,
    // replace the line above with:
    // const shouldRedirect = true;

    if (shouldRedirect && !isAlreadyOnLogin) {
      removeItemFromLocalStorage("vendor_token");
      window.location.href = "/login";
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
