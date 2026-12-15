import axiosInstance from "@/api/client/axiosInstance";

export async function getOnboardingPaymentStatus() {
  const { data } = await axiosInstance.get(
    "/api/vendors/onboarding-payment/status"
  );
  return data;
}

export async function createOnboardingOrder() {
  const { data } = await axiosInstance.post(
    "/api/vendors/onboarding-payment/create-order"
  );
  return data;
}

export async function verifyOnboardingPayment(payload) {
  const { data } = await axiosInstance.post(
    "/api/vendors/onboarding-payment/verify",
    payload
  );
  return data;
}

export async function markOnboardingPaymentFailed(payload) {
  const { data } = await axiosInstance.post(
    "/api/vendors/onboarding-payment/mark-failed",
    payload
  );
  return data;
}
