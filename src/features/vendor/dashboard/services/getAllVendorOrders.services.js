import axiosInstance from "@/api/client/axiosInstance";

export const getAllVendorOrders = async (vendorId) => {
  const response = await axiosInstance.get(`/vendor/${vendorId}/orders`);
  return response.data;
};

export const getVendorOrderDetails = async (vendorId, orderId) => {
  const response = await axiosInstance.get(
    `/vendor/${vendorId}/orders/${orderId}`,
  );
  return response.data;
};

export const updateVendorOrderStatus = async (vendorId, orderId, status) => {
  const response = await axiosInstance.put(
    `/vendor/${vendorId}/orders/${orderId}/status`,
    { status },
  );
  return response.data;
};

export const addVendorOrderNote = async (vendorId, orderId, note) => {
  const response = await axiosInstance.post(
    `/vendor/${vendorId}/orders/${orderId}/notes`,
    { note },
  );
  return response.data;
};
