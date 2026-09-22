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

/* ================= ALL ADMIN PRODUCTS ================= */
/* ================= SEARCH PRODUCTS (STOREFRONT) ================= */

export const searchProducts = async (params) => {
  const { data } = await axiosInstance.get("/search", { params });
  return data;
};
/* ================= VENDOR PRODUCTS ================= */

export const getAllVendorProducts = async ({ vendorId, payload }) => {
  const { data } = await axiosInstance.post(
    `/api/vendors/${vendorId}/products/grid`,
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
export const updateProduct = async ({ vendorId, payload }) => {
  const { data } = await axiosInstance.put(
    `/api/vendors/${vendorId}/products/${payload.id}`,
    payload,
  );
  return data;
};

/* ================= ADD PRODUCT TO VENDOR ================= */

export const addVendorProduct = async ({ vendorId, payload }) => {
  console.log(vendorId, payload, "ppppp");

  const { data } = await axiosInstance.post(
    `/api/vendors/${vendorId}/products/assign`,
    payload,
  );
  return data;
};

/* ================= DELETE PRODUCT ================= */

export const deleteProduct = async ({ vendorId, id }) => {
  const { data } = await axiosInstance.delete(
    `/api/vendors/${vendorId}/products/${id}`,
  );
  return data;
};

/* ================= TAX RATES ================= */

export const getTaxRates = async () => {
  const { data } = await axiosInstance.get("/api/tax-rates");
  return data;
};
