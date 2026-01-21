import {
  getProductById,
  updateProduct,
 
  getAllProducts,
  deleteProduct,
  addVendorProduct,
 
} from "@/services/product.service";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";





export const useAllProductsQuery = (payload) => {
  return useQuery({
    queryKey: ["AllProducts", payload],
    queryFn: () => getAllProducts(payload),
    enabled: payload !== undefined,
    keepPreviousData: true,
  });
};


export const useProductsQuery = () => {
  return useAllProductsQuery();
};

export const useProductByIdQuery = (id) => {
  return useQuery({
    queryKey: ["ProductById", id],
    queryFn: () => getProductById(id),
    enabled: !!id,
  });
};

export const useUpdateProductMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AllProducts"] });
    },
  });
};
export const useAddVendorProductMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addVendorProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AllProducts"] });
    },
  });
}
export const useDeleteProductMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AllProducts"] });
    },
  });
};
