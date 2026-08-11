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

export const getCustomerOrders = async (vendorId, customerId) => {
  const response = await axiosInstance.get(
    `api/vendors/${vendorId}/customers/${customerId}/orders`,
  );
  return response.data;
};

export const getcustomerCreditOrders = async (vendorId, customerId) => {
  const response = await axiosInstance.get(
    `api/vendors/${vendorId}/customers/${customerId}/BuyOnCredit/orders`,
  );
  return response.data;
};

export const getOrderDetails = async (orderId) => {
  const response = await axiosInstance.get(`/vendor/orders/${orderId}`);
  return response.data;
};

export const getAllSettlements = async (vendorId, customerId) => {
  const response = await axiosInstance.get(
    `api/vendors/${vendorId}/customers/${customerId}/settlement/summary`,
  );
  return response.data;
};

export const addSettlement = async (vendorId, customerId, settlementData) => {
  const response = await axiosInstance.post(
    `/api/vendors/${vendorId}/customers/${customerId}/settlement/add`,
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

export const linkUnlinkCustomer = async (vendorId, payload) => {
  const response = await axiosInstance.post(
    `api/vendors/${vendorId}/customers/link-unlink`,
    payload, // ✅ sends { customerId, vendorId, linkUnlink }
  );
  return response.data;
};
export const blockUnblockCustomer = async (vendorId) => {
  const response = await axiosInstance.post(
    `api/vendors/${vendorId}/customers/link-unlink`,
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

export const deleteCustomer = async (vendorId, payload) => {
  const response = await axiosInstance.post(
    `api/vendors/${vendorId}/customers/delete`,
    payload, // ✅ sends { customerId }
  );
  return response.data;
};

export const updateCustomer = async (vendorId, customerId, payload) => {
  const response = await axiosInstance.post(
    `api/vendors/${vendorId}/customers/update`,
    payload,
  );
  return response.data;
};

export const getCustomerProfile = async (userId) => {
  const response = await axiosInstance.get(
    `/api/core/userProfile/GetProfileByUserId?userId=${userId}`,
  );
  return response.data;
};

export const getCustomerAddress = async (profileId) => {
  const response = await axiosInstance.get(
    `/api/core/address/by-profile/${profileId}`,
  );
  return response.data;
};
export const updateCustomerBalance = async (vendorId, payload) => {
  const response = await axiosInstance.post(
    `/api/vendors/${vendorId}/customers/updateCustomerBalance`,
    payload,
  );
  return response.data;
};
