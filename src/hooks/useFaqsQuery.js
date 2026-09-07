import { faqData } from "@/services/faqs.service";
import { useQuery } from "@tanstack/react-query";

export const useFaqsQuery = () => {
  return useQuery({
    queryKey: ["faqsData"], // ✅ unique key, matches what this hook actually fetches
    queryFn: faqData,
  });
};
