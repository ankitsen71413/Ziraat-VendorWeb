import axiosInstance from "@/api/client/axiosInstance";

export const getCartRulesGrid = async (payload) => {
  const response = await axiosInstance.post(`/api/cart-rules/grid`, payload);

  return response.data;
};

export const addCartRule = async (payload) => {
  const response = await axiosInstance.post(`/api/cart-rules`, payload);

  return response.data;
};

export const getProductsGrid = async (vendorId, payload) => {
  const response = await axiosInstance.post(
    `/api/vendors/${vendorId}/products/grid`,
    payload,
  );

  return response.data;
};

export const getCartRuleById = async (cartRuleId) => {
  const response = await axiosInstance.get(`/api/cart-rules/${cartRuleId}`);

  return response.data;
};

export const updateCartRule = async (cartRuleId, payload) => {
  const response = await axiosInstance.put(
    `/api/cart-rules/${cartRuleId}`,
    payload,
  );

  return response.data;
};

export const deleteCartRule = async (cartRuleId) => {
  const response = await axiosInstance.delete(`/api/cart-rules/${cartRuleId}`);

  return response.data;
};

export const getCartRuleUsagesGrid = async (payload) => {
  const response = await axiosInstance.post(
    `/api/cart-rule-usages/grid`,
    payload,
  );

  return response.data;
};
