import { useQuery } from "@tanstack/react-query";
import { searchProducts } from "@/services/product.service";
import { useAllVendorProductsQuery } from "@/hooks/useProductsQuery";
import { useMemo, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { useAuth } from "@/providers/AuthContext";

const MAX_PAGES = 50; // safety cap so a bad response can never loop forever

// Fetches page 1, 2, 3... and merges them until a page brings nothing new
const fetchAllSearchPages = async (params) => {
  const all = [];
  const seen = new Set();
  let firstResponse = null;

  for (let page = 1; page <= MAX_PAGES; page++) {
    const res = await searchProducts({ ...params, page });
    if (page === 1) firstResponse = res;

    const fresh = (res?.products || []).filter((p) => !seen.has(p.id));
    if (fresh.length === 0) break;

    fresh.forEach((p) => seen.add(p.id));
    all.push(...fresh);
  }

  // Keep the same shape as before so filters/sort options still work
  return { ...firstResponse, products: all };
};

export function useAdminProducts(enabled = true) {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [sortBy, setSortBy] = useState("");
  const { vendorId } = useAuth();

  const debouncedSearch = useDebounce(search);

  // "page" is added inside fetchAllSearchPages, so it is not set here
  const params = useMemo(() => {
    const raw = {
      query: debouncedSearch || undefined,
      brand: brand || undefined,
      category: category || undefined,
      sort: sortBy || undefined,
    };
    return Object.fromEntries(
      Object.entries(raw).filter(([, v]) => v !== undefined && v !== ""),
    );
  }, [debouncedSearch, brand, category, sortBy]);

  const { data, isFetching, isError } = useQuery({
    queryKey: ["SearchProductsAll", params],
    queryFn: () => fetchAllSearchPages(params),
    keepPreviousData: true,
    retry: false,
    enabled,
  });

  const { data: vendorProducts } = useAllVendorProductsQuery(vendorId, {
    pagination: { start: 0, number: 1000 },
  });

  const assignedProductIds = useMemo(
    () => new Set(vendorProducts?.items?.map((vp) => vp.productId)),
    [vendorProducts],
  );

  return {
    products: data?.products || [],
    assignedProductIds,
    search,
    brand,
    category,
    sortBy,
    setSearch,
    setBrand,
    setCategory,
    setSortBy,
    brands: data?.filterOption?.brands || [],
    categories: data?.filterOption?.categories || [],
    sortOptions: data?.availableSortOptions || [],
    isFetching,
    isError,
  };
}
