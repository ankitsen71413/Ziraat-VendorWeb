import axiosInstance from "../../../utils/axiosInstance";

export const createVendorOffer = async (vendorId, payload) => {
  const response = await axiosInstance.post(
    `/api/vendor-dashboard/${vendorId}/offers/vendor`,
    payload,
  );
  return response.data;
};
