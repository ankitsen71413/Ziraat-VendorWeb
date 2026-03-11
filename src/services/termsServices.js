import mockAxios from "@/api/client/mockAxios";

export const termsData = async () => {
  const { data } = await mockAxios.get("/data/terms/termsData.json", {
    auth: false,
  });

  return data;
};
