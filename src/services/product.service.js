import axiosInstance from "@/api/client/axiosInstance";

export const quickSearchProducts = async (name) => {
  const { data } = await axiosInstance.get("/api/products/quick-search", {
    params: { name },
  });
  return data;
};

export const getAllProducts = async (payload) => {
  const { data } = await axiosInstance.post("/api/products/grid", payload);
  return data;
};

export const getProductById = async (id) => {
  const { data } = await axiosInstance.get(`/api/products/${id}`);
  return data;
};

export const updateProduct = async ({ id, payload }) => {
  const { data } = await axiosInstance.put(`/api/products/${id}`, payload);
  return data;
};

export const addVendorProduct = async (payload) => {
  const { data } = await axiosInstance.post(`/api/products`, payload);
  return data;
};

export const deleteProduct = async (id) => {
  const { data } = await axiosInstance.delete(`/api/products/${id}`);
  return data;
};
