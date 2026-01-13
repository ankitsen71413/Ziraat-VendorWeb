import axiosInstance from "@/api/client/axiosInstance";
import { apiGet } from "@/api/client/request";

export const getProducts = () => {
  return apiGet("/products.json");
};

export const getProductById = (id) => {
  return apiGet(`/api/products/${id}`);
};

// UPDATE
export const updateProduct = async ({ id, payload }) => {
  const { data } = await axiosInstance.put(
    `/api/products/${id}`,
    payload
  );
  return data;
};

// DELETE
export const deleteProduct = async (id) => {
  const { data } = await axiosInstance.delete(
    `/api/products/${id}`
  );
  return data;
};