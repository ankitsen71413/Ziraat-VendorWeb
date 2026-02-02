import mockAxios from "@/api/client/mockAxios";

export const faqData = async () => {
  const { data } = await mockAxios.get("/data/faqs/faq.json", {
    auth: false,
  });

  return data;
};
