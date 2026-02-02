import mockAxios from "@/api/client/mockAxios";

export const privacyData = async () => {
  const { data } = await mockAxios.get("/data/privacy/privacyData.json", {
    auth: false,
  });

  return data;
};
