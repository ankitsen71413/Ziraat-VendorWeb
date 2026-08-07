import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  addCartRule,
  deleteCartRule,
  getCartRuleById,
  getCartRulesGrid,
  getCartRuleUsagesGrid,
  getProductsGrid,
  updateCartRule,
} from "../services/Offers.services";

// ─── Shared Defaults ────────────────────────────────────────────────────────────

const defaultGridPayload = {
  pagination: { start: 0, totalItemCount: 0, number: 50 },
  search: {},
  sort: {},
};

// ─── Cart Rules ─────────────────────────────────────────────────────────────────

export const cartRuleKeys = {
  all: ["cart-rules"],

  grid: (payload) => [...cartRuleKeys.all, "grid", payload],
  detail: (id) => [...cartRuleKeys.all, id],
};

// Queries

export const useGetCartRulesGrid = (
  payload = defaultGridPayload,
  options = {},
) => {
  return useQuery({
    queryKey: cartRuleKeys.grid(payload),
    queryFn: () => getCartRulesGrid(payload),
    ...options,
  });
};

// Use this if you'd rather trigger the call manually (e.g. on filter/search/sort change)
export const useGetCartRulesGridMutation = (options = {}) => {
  return useMutation({
    mutationFn: (payload = defaultGridPayload) => getCartRulesGrid(payload),
    ...options,
  });
};

export const useGetCartRuleById = (cartRuleId, options = {}) => {
  return useQuery({
    queryKey: cartRuleKeys.detail(cartRuleId),
    queryFn: () => getCartRuleById(cartRuleId),
    enabled: !!cartRuleId,
    ...options,
  });
};

// Mutations

export const useAddCartRule = (options = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => addCartRule(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: cartRuleKeys.all });
    },

    ...options,
  });
};

export const useUpdateCartRule = (options = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ cartRuleId, payload }) =>
      updateCartRule(cartRuleId, payload),

    onSuccess: (_, { cartRuleId }) => {
      queryClient.invalidateQueries({
        queryKey: cartRuleKeys.detail(cartRuleId),
      });
      queryClient.invalidateQueries({ queryKey: cartRuleKeys.all });
    },

    ...options,
  });
};

export const useDeleteCartRule = (options = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (cartRuleId) => deleteCartRule(cartRuleId),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: cartRuleKeys.all });
    },

    ...options,
  });
};

// ─── Cart Rule Usages ───────────────────────────────────────────────────────────

export const cartRuleUsageKeys = {
  all: ["cart-rule-usages"],

  grid: (payload) => [...cartRuleUsageKeys.all, "grid", payload],
};

// Queries

export const useGetCartRuleUsagesGrid = (
  payload = defaultGridPayload,
  options = {},
) => {
  return useQuery({
    queryKey: cartRuleUsageKeys.grid(payload),
    queryFn: () => getCartRuleUsagesGrid(payload),
    ...options,
  });
};

// Use this if you'd rather trigger the call manually (e.g. on filter/search/sort change)
export const useGetCartRuleUsagesGridMutation = (options = {}) => {
  return useMutation({
    mutationFn: (payload = defaultGridPayload) =>
      getCartRuleUsagesGrid(payload),
    ...options,
  });
};

// ─── Products ───────────────────────────────────────────────────────────────────

// ─── Products ───────────────────────────────────────────────────────────────────

export const productKeys = {
  all: ["products"],

  grid: (vendorId, payload) => [...productKeys.all, "grid", vendorId, payload],
};

// Queries

export const useGetProductsGrid = (
  vendorId,
  payload = defaultGridPayload,
  options = {},
) => {
  return useQuery({
    queryKey: productKeys.grid(vendorId, payload),
    queryFn: () => getProductsGrid(vendorId, payload),
    enabled: !!vendorId,
    ...options,
  });
};

// Use this if you'd rather trigger the call manually
export const useGetProductsGridMutation = (options = {}) => {
  return useMutation({
    mutationFn: ({ vendorId, payload = defaultGridPayload }) =>
      getProductsGrid(vendorId, payload),
    ...options,
  });
};
