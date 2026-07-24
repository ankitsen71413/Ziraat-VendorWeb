import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addVendorOrderNote,
  getAllVendorOrders,
  getOrderHistory,
  getorderstatuses,
  getVendorOrderDetails,
  getVendorPaymentReleaseStatus,
  getVendorRazorpayPaymentStatus,
  releaseVendorPayment,
  updateVendorOrderStatus,
} from "../services/getAllVendorOrders.services";

export const vendorOrderKeys = {
  all: (vendorId) => ["vendorOrders", vendorId],
  detail: (vendorId, orderId) => ["vendorOrders", vendorId, orderId],
};

export const useGetAllVendorOrders = (payload) => {
  return useQuery({
    queryKey: ["vendor-orders", payload],
    queryFn: () => getAllVendorOrders(payload),
    keepPreviousData: true,
  });
};

export const useGetVendorOrderDetails = (id) => {
  return useQuery({
    queryKey: ["vendor-order-details", id],
    queryFn: () => getVendorOrderDetails(id),
    enabled: !!id, // only fires when id is truthy
  });
};

export const useUpdateVendorOrderStatus = (options = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ orderId, statusId, note }) =>
      updateVendorOrderStatus(orderId, { statusId, note }),
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({
        queryKey: ["vendor-order-details", variables.orderId], // ← match your GET hook's key exactly
      });
      queryClient.invalidateQueries({ queryKey: ["vendor-orders"] });

      // ← call the onSuccess passed from the component (for local history update)
      options.onSuccess?.(data, variables, context);
    },
    ...options,
  });
};

export const useReleaseVendorPayment = () => {
  return useMutation({
    mutationFn: ({ orderId, force = true }) =>
      releaseVendorPayment(orderId, force),
    onSuccess: (data) => {
      // e.g. toast.success("Vendor payment released");
    },
    onError: (error) => {
      // e.g. toast.error(error?.response?.data?.message || "Failed to release payment");
    },
  });
};

export const useGetVendorPaymentReleaseStatus = (orderId) => {
  return useQuery({
    queryKey: ["vendor-payment-release-status", orderId],
    queryFn: () => getVendorPaymentReleaseStatus(orderId),
    enabled: !!orderId,
  });
};

export const useGetVendorRazorpayPaymentStatus = (orderId, options = {}) => {
  return useQuery({
    queryKey: ["vendor-razorpay-payment-status", orderId],
    queryFn: () => getVendorRazorpayPaymentStatus(orderId),
    enabled: Boolean(orderId),
    refetchInterval: (data) => {
      const status = data?.status;
      return status === "Pending" || status === "Processing" ? 5000 : false;
    },
    ...options,
  });
};

export const useGetOrderStatuses = () => {
  return useQuery({
    queryKey: ["order-statuses"],
    queryFn: getorderstatuses,
    staleTime: Infinity, // statuses never change, no need to refetch
  });
};
export const useGetOrderHistory = (id) => {
  return useQuery({
    queryKey: ["order-history", id],
    queryFn: () => getOrderHistory(id),
    enabled: !!id,
  });
};
export const useAddVendorOrderNote = (vendorId, options = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ orderId, note }) =>
      addVendorOrderNote(vendorId, orderId, note),
    onSuccess: (data, { orderId }) => {
      queryClient.invalidateQueries({
        queryKey: vendorOrderKeys.detail(vendorId, orderId),
      });
    },
    ...options,
  });
};
