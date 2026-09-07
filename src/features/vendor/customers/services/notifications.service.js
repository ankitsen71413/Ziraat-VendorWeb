import axiosInstance from "@/api/client/axiosInstance";

// ─────────────────────────────────────────
// Get Notification Token
// Fetches the registered device token for a specific userId (customerId)
// ─────────────────────────────────────────
export const getNotificationToken = async (userId) => {
  const response = await axiosInstance.get(`/api/notifications/devices`, {
    params: { userId },
  });
  return response.data;
};

// ─────────────────────────────────────────
// Send Notification
// Sends an admin push notification to the given user(s)
// ─────────────────────────────────────────
export const sendNotification = async (notificationData) => {
  const response = await axiosInstance.post(
    "/api/notifications/admin/send",
    notificationData,
  );
  return response.data;
};
