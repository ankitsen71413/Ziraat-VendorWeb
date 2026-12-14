import axiosInstance from "@/api/client/axiosInstance";

export async function getVendorCoveragePoints() {
  const { data } = await axiosInstance.get("/api/core/vendor-coverage");
  return data;
}

export async function createVendorCoveragePoint(payload) {
  const { data } = await axiosInstance.post("/api/core/vendor-coverage", payload);
  return data;
}

export async function updateVendorCoveragePoint(id, payload) {
  const { data } = await axiosInstance.put(
    `/api/core/vendor-coverage/${id}`,
    payload
  );
  return data;
}

export async function toggleVendorCoveragePointStatus(id, isActive) {
  const { data } = await axiosInstance.patch(
    `/api/core/vendor-coverage/${id}/status`,
    { isActive }
  );
  return data;
}

export async function deleteVendorCoveragePoint(id) {
  const { data } = await axiosInstance.delete(`/api/core/vendor-coverage/${id}`);
  return data;
}
