import { useQueryClient } from "@tanstack/react-query";
import { createVendorOffer } from "../services/offers.services";

export const useCreateVendorOffer = (vendorId, options = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => createVendorOffer(vendorId, payload),
    onSuccess: (data, variables, context) => {
      // Refresh the vendor's offers list so the new offer shows up
      // ← adjust "vendor-offers" to match whatever query key your
      //   offers-list hook actually uses
      queryClient.invalidateQueries({
        queryKey: ["vendor-offers", vendorId],
      });

      options.onSuccess?.(data, variables, context);
    },
    onError: (error, variables, context) => {
      options.onError?.(error, variables, context);
    },
    ...options,
  });
};
