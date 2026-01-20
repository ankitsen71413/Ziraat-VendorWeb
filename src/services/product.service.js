import axiosInstance from "@/api/client/axiosInstance";



export const getAllProducts = async (payload) => {
  const { data } = await axiosInstance.post("/api/products/grid", payload, {
    auth: true,
  });

  return data;
};

export const getProductById = async (id) => {
  const { data } = await axiosInstance.get(`/api/products/${id}`, {
    auth: true,
  });

  return data;
};


export const updateProduct = async ({ id, payload }) => {
  const { data } = await axiosInstance.put(`/api/products/${id}`, payload, {
    auth: true,
  });

  return data;
};

export const addVendorProduct = async (payload) => {
  const { data } = await axiosInstance.post(`/api/products`, payload, {
    auth: true,
  });

  return data;
};
export const deleteProduct = async (id) => {
  const { data } = await axiosInstance.delete(`/api/products/${id}`, {
    auth: true,
  });

  return data;
};