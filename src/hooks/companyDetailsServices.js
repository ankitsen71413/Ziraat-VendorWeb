import axiosInstance from "@/api/client/axiosInstance";

export const companyDetailsData = async () => {
  const { data } = await axiosInstance.get("/data/companyDetails/companyDetails.json", {
    auth: false,
  });

  return data;
};