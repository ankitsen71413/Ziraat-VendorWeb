import axiosInstance from "@/api/client/axiosInstance";

export const getAllVendorOrders = async (payload) => {
  const response = await axiosInstance.post("api/orders/grid", payload);

  return response.data;
};
export const getVendorOrderDetails = async (id) => {
  const response = await axiosInstance.get(`/api/orders/${id}`);
  return response.data;
};

export const updateVendorOrderStatus = async (id, body) => {
  const response = await axiosInstance.post(
    `/api/orders/change-order-status/${id}`,
    body,
  );
  return response.data;
};
export const getorderstatuses = async () => {
  const response = await axiosInstance.get("/api/orders/order-status");
  return response.data;
};
export const releaseVendorPayment = async (orderId, force = true) => {
  const response = await axiosInstance.post(
    `/api/paymentRazor/orders/${orderId}/release-vendor-payment`,
    { force },
  );
  return response.data;
};

export const getVendorPaymentReleaseStatus = async (orderId) => {
  const response = await axiosInstance.get(
    `/api/paymentRazor/orders/${orderId}/vendor-payment-release`,
  );
  return response.data;
};

export const getVendorRazorpayPaymentStatus = async (orderId) => {
  const response = await axiosInstance.get(
    `/api/paymentRazor/orders/${orderId}/vendor-payment-release/status`,
  );
  return response.data;
};

export const getOrderHistory = async (id) => {
  const response = await axiosInstance.get(`/api/orders/${id}/history`);
  return response.data;
};

export const addVendorOrderNote = async (vendorId, orderId, note) => {
  const response = await axiosInstance.post(
    `/vendor/${vendorId}/orders/${orderId}/notes`,
    { note },
  );
  return response.data;
};
