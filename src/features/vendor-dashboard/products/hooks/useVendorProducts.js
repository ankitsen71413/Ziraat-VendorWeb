import { useAllVendorProductsQuery } from "@/hooks/useProductsQuery";
import { useMemo, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";

export function useVendorProducts() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("Name");
  const [reverse, setReverse] = useState(true);
  const [page, setPage] = useState(1);

  const rowsPerPage = 10;
  const debouncedSearch = useDebounce(search);

  const payload = useMemo(
    () => ({
      pagination: {
        start: (page - 1) * rowsPerPage,
        number: rowsPerPage,
      },
      search: {
        predicateObject: {
          Name: debouncedSearch || null,
          IsPublished: true,
        },
      },
      sort: {
        predicate: "",
        reverse,
      },
    }),
    [page, rowsPerPage, debouncedSearch, sortBy, reverse],
  );

  const { data, isFetching, isError } = useAllVendorProductsQuery(payload);

  return {
    vendorProducts: data?.items || [],
    search,
    sortBy,
    reverse,
    setSearch,
    setSortBy,
    setReverse,
    isFetching,
    isError,
  };
}
