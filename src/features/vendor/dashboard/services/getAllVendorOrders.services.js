import axiosInstance from "@/api/client/axiosInstance";

export const getAllVendorOrders = async (payload) => {
  const response = await axiosInstance.post("api/orders/grid", payload);

  return response.data;
};
export const getVendorOrderDetails = async (id) => {
  const response = await axiosInstance.get(`/api/orders/${id}`);
  return response.data;
};

export const updateVendorOrderStatus = async (vendorId, orderId, status) => {
  const response = await axiosInstance.put(`/api/orders/${orderId}/status`, {
    status,
  });
  return response.data;
};

export const addVendorOrderNote = async (vendorId, orderId, note) => {
  const response = await axiosInstance.post(
    `/vendor/${vendorId}/orders/${orderId}/notes`,
    { note },
  );
  return response.data;
};
