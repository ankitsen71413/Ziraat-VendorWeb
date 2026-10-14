import axios from "axios";
import axiosInstance from "@/api/client/axiosInstance";

// Separate client for this public page. It reuses your baseURL but has NO
// interceptors, so a 401 from the login API does not trigger the global
// "redirect to /login" logic and the user stays on this page.
const publicClient = axios.create({
  baseURL: axiosInstance.defaults.baseURL,
  headers: { "Content-Type": "application/json" },
});

// POST /api/core/account/login
// payload: { mobileNumber, password }
// response: { success, token, tokenExpiry, user, roles, vendorId }
export const LoginUser = async ({ mobileNumber, password }) => {
  const response = await publicClient.post("/api/core/account/login", {
    mobileNumber,
    password,
  });
  return response.data;
};

// DELETE /api/users/{id}
// The token is passed explicitly, nothing is read from your auth store.
export const DeleteUser = async (id, token) => {
  const response = await publicClient.delete(`/api/users/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};
