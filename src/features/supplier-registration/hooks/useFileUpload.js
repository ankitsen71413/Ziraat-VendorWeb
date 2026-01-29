import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  deleteUploadedFile,
  uploadFile,
} from "../services/fileUploadService";

export const useFileUploadMutation = () =>
  useMutation({
    mutationFn: uploadFile,
  });

export const useFileDeleteMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUploadedFile,

    onSuccess: (_, variables) => {
      /**
       * variables = payload passed to mutate()
       * example: { blobName, userId }
       */

      // ✅ Invalidate profile-related queries
      queryClient.invalidateQueries({
        queryKey: ["profile"],
      });

      queryClient.invalidateQueries({
        queryKey: ["vendorProfile"],
      });

      // Optional: if userId is available
      if (variables?.userId) {
        queryClient.invalidateQueries({
          queryKey: ["profile", variables.userId],
        });

        queryClient.invalidateQueries({
          queryKey: ["vendorProfile", variables.userId],
        });
      }
    },
  });
};
