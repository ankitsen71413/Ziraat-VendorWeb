import {
  useAddVendorProductMutation,
  useAllProductsQuery,
  useAllVendorProductsQuery,
  useUpdateProductMutation,
  useDeleteProductMutation,
} from "@/hooks/useProductsQuery";
import { useMemo, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";

export function useAllProducts() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("name");
  const [reverse, setReverse] = useState(true);

  const rowsPerPage = 10;
  const debouncedSearch = useDebounce(search);

  const payload = useMemo(
    () => ({
      pagination: { start: (page - 1) * rowsPerPage, number: rowsPerPage },
      search: {
        predicateObject: { name: debouncedSearch ? [debouncedSearch] : [] },
      },
      sort: { predicate: "", reverse },
    }),
    [page, rowsPerPage, debouncedSearch, sortBy, reverse],
  );

  const { data, isFetching, isError } = useAllProductsQuery(payload);
  const { data: vendorProducts, isPending: isPendingVendorProducts } =
    useAllVendorProductsQuery(payload);
  const assignedProductIds = useMemo(() => {
    return new Set(vendorProducts?.items?.map((vp) => vp.productId));
  }, [vendorProducts]);

  return {
    products: data?.items || [],
    vendorProducts: vendorProducts?.items || [],
    assignedProductIds,
    search,
    sortBy,
    reverse,
    setSearch,
    setSortBy,
    setReverse,
    isFetching,
    isError,
    isPendingVendorProducts,
  };
}
