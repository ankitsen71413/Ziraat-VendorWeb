import { faqData } from "@/services/faqs.service";
import { useQuery } from "@tanstack/react-query";

export const useFaqsQuery = () => {
  return useQuery({
    queryKey: ["privacyData"],
    queryFn: faqData,
  });
};
