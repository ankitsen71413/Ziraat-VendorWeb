import axiosInstance from "@/api/client/axiosInstance";

// district api
export const getDistricts = async (stateOrProvinceId) => {
  const response = await axiosInstance.get(
    `/api/states-provinces/${stateOrProvinceId}/districts`
  );

  return response.data;
};


// state api

export const getStates = async (countryId) => {
  const response = await axiosInstance.get(
    `/api/countries/${countryId}/states-provinces`
  );

  return response.data;
};