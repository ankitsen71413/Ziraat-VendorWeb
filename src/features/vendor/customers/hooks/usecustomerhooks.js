import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  addCustomer,
  addSettlement,
  blockUnblockCustomer,
  deleteCustomer,
  deleteSettlement,
  getAllCustomers,
  getAllSettlements,
  getCustomerDetails,
  getCustomerOrders,
  getOrderDetails,
  getSettlementDetails,
  linkUnlinkCustomer,
  searchCustomers,
  updateCustomer,
  updateSettlement,
} from "../services/customers.services";

export const vendorKeys = {
  all: ["vendor"],

  customers: () => [...vendorKeys.all, "customers"],
  customer: (id) => [...vendorKeys.customers(), id],
  customerOrders: (id) => [...vendorKeys.customer(id), "orders"],
  customerSearch: (query) => [...vendorKeys.customers(), "search", query],

  orders: () => [...vendorKeys.all, "orders"],
  order: (id) => [...vendorKeys.orders(), id],

  settlements: () => [...vendorKeys.all, "settlements"],
  settlement: (id) => [...vendorKeys.settlements(), id],
};

// ─── Customer Queries ───────────────────────────────────────────────────────────

export const useGetAllCustomers = (vendorId, options = {}) => {
  return useQuery({
    queryKey: vendorKeys.customers(vendorId),

    queryFn: () => getAllCustomers(vendorId),

    enabled: !!vendorId,

    ...options,
  });
};

export const useGetCustomerDetails = (customerId, options = {}) => {
  return useQuery({
    queryKey: vendorKeys.customer(customerId),
    queryFn: () => getCustomerDetails(customerId),
    enabled: !!customerId,
    ...options,
  });
};

export const useGetCustomerOrders = (customerId, options = {}) => {
  return useQuery({
    queryKey: vendorKeys.customerOrders(customerId),
    queryFn: () => getCustomerOrders(customerId),
    enabled: !!customerId,
    ...options,
  });
};

export const useSearchCustomers = (options = {}) => {
  return useMutation({
    mutationFn: ({ vendorId, payload }) => searchCustomers(vendorId, payload),
    ...options,
  });
};

// ─── Order Queries ──────────────────────────────────────────────────────────────

export const useGetOrderDetails = (orderId, options = {}) => {
  return useQuery({
    queryKey: vendorKeys.order(orderId),
    queryFn: () => getOrderDetails(orderId),
    enabled: !!orderId,
    ...options,
  });
};

// ─── Settlement Queries ─────────────────────────────────────────────────────────

export const useGetAllSettlements = (options = {}) => {
  return useQuery({
    queryKey: vendorKeys.settlements(),
    queryFn: getAllSettlements,
    ...options,
  });
};

export const useGetSettlementDetails = (settlementId, options = {}) => {
  return useQuery({
    queryKey: vendorKeys.settlement(settlementId),
    queryFn: () => getSettlementDetails(settlementId),
    enabled: !!settlementId,
    ...options,
  });
};

// ─── Customer Mutations ─────────────────────────────────────────────────────────

export const useAddCustomer = (options = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ vendorId, payload }) => addCustomer(vendorId, payload),

    onSuccess: (_, { vendorId }) => {
      queryClient.invalidateQueries({
        queryKey: ["customers", vendorId],
      });
    },

    ...options,
  });
};

export const useUpdateCustomer = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    // ✅ vendorId now passed through and forwarded to service
    mutationFn: ({ vendorId, customerId, payload }) =>
      updateCustomer(vendorId, customerId, payload),
    onSuccess: (_, { customerId }) => {
      queryClient.invalidateQueries({
        queryKey: vendorKeys.customer(customerId),
      });
      queryClient.invalidateQueries({ queryKey: vendorKeys.customers() });
    },
    ...options,
  });
};

export const useDeleteCustomer = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    // ✅ vendorId now passed through, payload { customerId } sent as body
    mutationFn: ({ vendorId, payload }) => deleteCustomer(vendorId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: vendorKeys.customers() });
    },
    ...options,
  });
};

export const useLinkUnlinkCustomer = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ vendorId, payload }) =>
      linkUnlinkCustomer(vendorId, payload), // ✅ vendorId passed through
    onSuccess: (_, { payload }) => {
      queryClient.invalidateQueries({
        queryKey: vendorKeys.customer(payload.customerId),
      });
      queryClient.invalidateQueries({ queryKey: vendorKeys.customers() });
    },
    ...options,
  });
};

export const useBlockUnblockCustomer = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ customerId, action }) =>
      blockUnblockCustomer(customerId, action),
    onSuccess: (_, { customerId }) => {
      queryClient.invalidateQueries({
        queryKey: vendorKeys.customer(customerId),
      });
      queryClient.invalidateQueries({ queryKey: vendorKeys.customers() });
    },
    ...options,
  });
};

// ─── Settlement Mutations ───────────────────────────────────────────────────────

export const useAddSettlement = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (settlementData) => addSettlement(settlementData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: vendorKeys.settlements() });
    },
    ...options,
  });
};

export const useUpdateSettlement = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ settlementId, settlementData }) =>
      updateSettlement(settlementId, settlementData),
    onSuccess: (_, { settlementId }) => {
      queryClient.invalidateQueries({
        queryKey: vendorKeys.settlement(settlementId),
      });
      queryClient.invalidateQueries({ queryKey: vendorKeys.settlements() });
    },
    ...options,
  });
};

export const useDeleteSettlement = (options = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (settlementId) => deleteSettlement(settlementId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: vendorKeys.settlements() });
    },
    ...options,
  });
};
