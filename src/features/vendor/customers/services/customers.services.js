import axiosInstance from "@/api/client/axiosInstance";

export const getAllCustomers = async (vendorId) => {
  const response = await axiosInstance.get(
    `/api/vendors/${vendorId}/customers/all`,
  );

  return response.data;
};

export const getCustomerDetails = async (customerId) => {
  const response = await axiosInstance.get(`/vendor/customers/${customerId}`);
  return response.data;
};

export const getCustomerOrders = async (customerId) => {
  const response = await axiosInstance.get(
    `/vendor/customers/${customerId}/orders`,
  );
  return response.data;
};

export const getOrderDetails = async (orderId) => {
  const response = await axiosInstance.get(`/vendor/orders/${orderId}`);
  return response.data;
};

export const getAllSettlements = async () => {
  const response = await axiosInstance.get("/vendor/settlements");
  return response.data;
};

export const getSettlementDetails = async (settlementId) => {
  const response = await axiosInstance.get(
    `/vendor/settlements/${settlementId}`,
  );
  return response.data;
};

export const addSettlement = async (settlementData) => {
  const response = await axiosInstance.post(
    "/vendor/settlements",
    settlementData,
  );
  return response.data;
};

export const updateSettlement = async (settlementId, settlementData) => {
  const response = await axiosInstance.put(
    `/vendor/settlements/${settlementId}`,
    settlementData,
  );
  return response.data;
};

export const deleteSettlement = async (settlementId) => {
  const response = await axiosInstance.delete(
    `/vendor/settlements/${settlementId}`,
  );
  return response.data;
};

export const linkUnlinkCustomer = async (customerId, action) => {
  const response = await axiosInstance.post(
    `/vendor/customers/${customerId}/${action}`,
  );
  return response.data;
};

export const blockUnblockCustomer = async (customerId, action) => {
  const response = await axiosInstance.post(
    `/vendor/customers/${customerId}/${action}`,
  );
  return response.data;
};

export const searchCustomers = async (vendorId, payload) => {
  const response = await axiosInstance.post(
    `/api/vendors/${vendorId}/customers/search`,
    payload,
  );

  return response.data;
};

export const addCustomer = async (vendorId, payload) => {
  const response = await axiosInstance.post(
    `/api/vendors/${vendorId}/customers/add`,
    payload,
  );

  return response.data;
};

export const deleteCustomer = async (customerId) => {
  const response = await axiosInstance.delete(
    `/vendor/customers/${customerId}`,
  );
  return response.data;
};

export const updateCustomer = async (customerId, payload) => {
  const response = await axiosInstance.put(
    `/vendor/customers/${customerId}`,
    payload,
  );
  return response.data;
};
