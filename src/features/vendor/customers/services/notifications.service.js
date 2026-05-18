import notificationInstance from "@/api/client/notificationInstance";
import { getItemFromLocalStorage } from "@/utils/localStorage";

// ─────────────────────────────────────────
// Get Notification Token
// Fetches the device token for the current user using userId from localStorage
// ─────────────────────────────────────────
export const getNotificationToken = async () => {
  const userId = getItemFromLocalStorage("user_id");
  const response = await notificationInstance.get(`/api/devices`, {
    params: { userId },
  });
  return response.data;
};

// ─────────────────────────────────────────
// Send Notification
// Sends a push notification with the provided payload
// ─────────────────────────────────────────
export const sendNotification = async (notificationData) => {
  const response = await notificationInstance.post(
    "/api/notifications/send-notification",
    notificationData,
  );
  return response.data;
};
