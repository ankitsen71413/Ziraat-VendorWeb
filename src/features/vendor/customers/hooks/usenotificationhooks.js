import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getNotificationToken,
  sendNotification,
} from "../services/notifications.service";

// ─────────────────────────────────────────
// Query Keys
// ─────────────────────────────────────────
export const notificationKeys = {
  all: ["notifications"],
  token: (userId) => ["notifications", "token", userId],
};

// ─────────────────────────────────────────
// Hook — Get Notification Token
// (Not used by the admin/send reminder flow — kept for other use cases.)
// ─────────────────────────────────────────
export const useGetNotificationToken = (userId, options = {}) => {
  return useQuery({
    queryKey: notificationKeys.token(userId),
    queryFn: () => getNotificationToken(userId),
    staleTime: 1000 * 60 * 10, // 10 minutes
    retry: 2,
    ...options,
    enabled: !!userId && (options.enabled ?? true),
  });
};

// ─────────────────────────────────────────
// Hook — Send Notification
// Exposes mutateAsync so callers can await the real response body
// (this endpoint returns { sent: number }, not { success: boolean }).
// ─────────────────────────────────────────
export const useSendNotification = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (notificationData) => sendNotification(notificationData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notificationKeys.all });
    },
    onError: (error) => {
      console.error("Failed to send notification:", error);
    },
  });
};
