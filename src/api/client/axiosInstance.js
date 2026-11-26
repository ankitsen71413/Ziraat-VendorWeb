import axios from "axios";
import { USE_MOCK_API } from "@/api/config/apiMode";
import { API_BASE_URL } from "@/api/config/apiBaseUrl";
import {
  getItemFromLocalStorage,
  removeItemFromLocalStorage,
} from "@/utils/localStorage";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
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

    const shouldRedirect = status === 401; // only redirect on 401

    if (shouldRedirect && !isAlreadyOnLogin) {
      removeItemFromLocalStorage("vendor_token");
      window.location.href = "/login";
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
