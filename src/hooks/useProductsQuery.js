import {
  getProductById,
  updateProduct,
  getAllProducts,
  deleteProduct,
  addVendorProduct,
  quickSearchProducts,
  getAllVendorProducts,
  searchProducts,
  getTaxRates,
} from "@/services/product.service";

import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";

/* ================= QUICK SEARCH ================= */

export const useQuickSearchProducts = (name) => {
  return useQuery({
    queryKey: ["QuickSearch", name],
    queryFn: () => quickSearchProducts(name),
    enabled: !!name,
    keepPreviousData: true,
  });
};

export const useSearchProductsQuery = (params, options = {}) => {
  return useQuery({
    queryKey: ["SearchProducts", params],
    queryFn: () => searchProducts(params),
    keepPreviousData: true,
    retry: false,
    ...options,
  });
};
/* ================= ALL PRODUCTS (CATALOG) ================= */

export const useAllProductsQuery = (payload) => {
  return useQuery({
    queryKey: ["AllProducts", payload],
    queryFn: () => getAllProducts(payload),
    keepPreviousData: true,
    retry: false,
  });
};

/* ================= VENDOR PRODUCTS ================= */

export const useAllVendorProductsQuery = (vendorId, payload) => {
  return useQuery({
    queryKey: ["AllVendorProducts", vendorId, payload],
    queryFn: () => getAllVendorProducts({ vendorId, payload }),
    enabled: !!vendorId,
    keepPreviousData: true,
  });
};

/* ================= PRODUCT BY ID ================= */

export const useProductByIdQuery = (id) => {
  return useQuery({
    queryKey: ["ProductById", id],
    queryFn: () => getProductById(id),
    enabled: !!id,
  });
};

/* ================= ADD VENDOR PRODUCT ================= */

// export const useAddVendorProductMutation = () => {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: addVendorProduct,
//     onSuccess: () => {
//       queryClient.invalidateQueries({
//         queryKey: ["AllVendorProducts"],
//         exact: false,
//       });
//     },
//   });
// };

export const useAddVendorProductMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addVendorProduct,

    onSuccess: (_, variables) => {
      const { vendorId } = variables;

      queryClient.invalidateQueries({
        queryKey: ["AllVendorProducts", vendorId],
      });

      queryClient.invalidateQueries({
        queryKey: ["AllProducts"],
      });
    },
  });
};

/* ================= UPDATE PRODUCT ================= */

// export const useUpdateProductMutation = () => {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: updateProduct,
//     onSuccess: () => {
//       queryClient.invalidateQueries({
//         queryKey: ["AllVendorProducts"],
//         exact: false,
//       });
//     },
//   });
// };

export const useUpdateProductMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProduct,

    onSuccess: (_, variables) => {
      const { vendorId } = variables;

      queryClient.invalidateQueries({
        queryKey: ["AllVendorProducts", vendorId],
      });
    },
  });
};

/* ================= DELETE PRODUCT ================= */

// export const useDeleteProductMutation = () => {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: deleteProduct,
//     onSuccess: () => {
//       queryClient.invalidateQueries({
//         queryKey: ["AllVendorProducts"],
//         exact: false,
//       });
//     },
//   });
// };

/* ================= DELETE PRODUCT ================= */

export const useDeleteProductMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProduct,

    onSuccess: (_, variables) => {
      const { vendorId } = variables;

      // Refresh vendor products
      queryClient.invalidateQueries({
        queryKey: ["AllVendorProducts", vendorId],
      });

      // Refresh admin catalog
      queryClient.invalidateQueries({
        queryKey: ["AllProducts"],
      });
    },
  });
};

/* ================= TAX RATES ================= */

export const useTaxRatesQuery = () => {
  return useQuery({
    queryKey: ["TaxRates"],
    queryFn: getTaxRates,
    staleTime: 5 * 60 * 1000, // tax rates rarely change; avoid refetching on every render
  });
};
