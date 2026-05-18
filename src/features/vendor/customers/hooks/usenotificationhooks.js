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
  token: () => ["notifications", "token"],
};

// ─────────────────────────────────────────
// Hook — Get Notification Token
// Fetches the registered device token for push notifications
// ─────────────────────────────────────────
export const useGetNotificationToken = () => {
  return useQuery({
    queryKey: notificationKeys.token(),
    queryFn: getNotificationToken,
    staleTime: 1000 * 60 * 10, // 10 minutes
    retry: 2,
  });
};

// ─────────────────────────────────────────
// Hook — Send Notification
// Sends a push notification with the provided payload
// ─────────────────────────────────────────
export const useSendNotification = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (notificationData) => sendNotification(notificationData),
    onSuccess: () => {
      // Invalidate notification-related queries after a successful send
      queryClient.invalidateQueries({ queryKey: notificationKeys.all });
    },
    onError: (error) => {
      console.error("Failed to send notification:", error);
    },
  });
};
