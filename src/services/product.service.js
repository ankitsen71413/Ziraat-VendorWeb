import axiosInstance from "@/api/client/axiosInstance";

/* ================= QUICK SEARCH ================= */

export const quickSearchProducts = async (name) => {
  const { data } = await axiosInstance.get("/api/products/quick-search", {
    params: { name },
  });
  return data;
};

/* ================= ALL CATALOG PRODUCTS ================= */

export const getAllProducts = async (payload) => {
  const { data } = await axiosInstance.post(
    "/api/catalog/ProductsApi/grid",
    payload,
  );
  return data;
};

/* ================= VENDOR PRODUCTS ================= */

export const getAllVendorProducts = async (payload) => {
  const { data } = await axiosInstance.post(
    "/api/vendors/10/products/grid",
    payload,
  );
  return data;
};

/* ================= PRODUCT BY ID ================= */

export const getProductById = async (id) => {
  const { data } = await axiosInstance.get(`/api/products/${id}`);
  return data;
};

/* ================= UPDATE PRODUCT ================= */
/**
 * @param {Object} params
 * @param {number} params.id - Product ID
 * @param {Object} params.payload - Update payload
 */
export const updateProduct = async ({ payload }) => {
  const { data } = await axiosInstance.put(
    `/api/vendors/10/products/${payload.id}`,
    payload,
  );
  return data;
};

/* ================= ADD PRODUCT TO VENDOR ================= */

export const addVendorProduct = async (payload) => {
  const { data } = await axiosInstance.post(
    "/api/vendors/10/products/assign",
    payload,
  );
  return data;
};

/* ================= DELETE PRODUCT ================= */

export const deleteProduct = async (id) => {
  const { data } = await axiosInstance.delete(`/api/vendors/10/products/${id}`);
  return data;
};
