import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addVendorOrderNote,
  getAllVendorOrders,
  getVendorOrderDetails,
  updateVendorOrderStatus,
} from "../services/getAllVendorOrders.services";

export const vendorOrderKeys = {
  all: (vendorId) => ["vendorOrders", vendorId],
  detail: (vendorId, orderId) => ["vendorOrders", vendorId, orderId],
};

export const useGetAllVendorOrders = (vendorId, options = {}) => {
  return useQuery({
    queryKey: vendorOrderKeys.all(vendorId),
    queryFn: () => getAllVendorOrders(vendorId),
    enabled: !!vendorId,
    ...options,
  });
};

export const useGetVendorOrderDetails = (vendorId, orderId, options = {}) => {
  return useQuery({
    queryKey: vendorOrderKeys.detail(vendorId, orderId),
    queryFn: () => getVendorOrderDetails(vendorId, orderId),
    enabled: !!vendorId && !!orderId,
    ...options,
  });
};

export const useUpdateVendorOrderStatus = (vendorId, options = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ orderId, status }) =>
      updateVendorOrderStatus(vendorId, orderId, status),
    onSuccess: (data, { orderId }) => {
      queryClient.invalidateQueries({
        queryKey: vendorOrderKeys.all(vendorId),
      });
      queryClient.invalidateQueries({
        queryKey: vendorOrderKeys.detail(vendorId, orderId),
      });
    },
    ...options,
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
