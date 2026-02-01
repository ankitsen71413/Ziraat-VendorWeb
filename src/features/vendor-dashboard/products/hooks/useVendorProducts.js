// import { useAllVendorProductsQuery } from "@/hooks/useProductsQuery";
// import { useMemo, useState } from "react";
// import { useDebounce } from "@/hooks/useDebounce";
// import { useAuth } from "@/providers/AuthContext";

// export function useVendorProducts() {
//   const [search, setSearch] = useState("");
//   const [sortBy, setSortBy] = useState("ProductName");
//   const [reverse, setReverse] = useState(true);
//   const [page, setPage] = useState(1);
//   const { vendorId } = useAuth();

//   const rowsPerPage = 10;
//   const debouncedSearch = useDebounce(search);

//   const payload = useMemo(
//     () => ({
//       pagination: {
//         start: (page - 1) * rowsPerPage,
//         number: rowsPerPage,
//       },
//       search: {
//         predicateObject: {
//           Name: debouncedSearch || null,
//           IsPublished: true,
//         },
//       },
//       sort: {
//         predicate: sortBy || "",
//         reverse,
//       },
//     }),
//     [page, rowsPerPage, debouncedSearch, sortBy, reverse],
//   );

//   const { data, isFetching, isError } = useAllVendorProductsQuery(
//     vendorId,
//     payload,
//   );
//   const assignedProductIds = useMemo(
//     () => new Set(data?.items?.map((vp) => vp.productId)),
//     [data],
//   );

//   return {
//     vendorProducts: data?.items || [],
//     assignedProductIds,
//     search,
//     sortBy,
//     reverse,
//     setSearch,
//     setSortBy,
//     setReverse,
//     isFetching,
//     isError,
//     page,
// setPage,
// totalPages
//   };
// }
import { useAllVendorProductsQuery } from "@/hooks/useProductsQuery";
import { useMemo, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { useAuth } from "@/providers/AuthContext";
import { useEffect } from "react";

export function useVendorProducts() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("ProductName");
  const [reverse, setReverse] = useState(true);
  const [page, setPage] = useState(1);

  const { vendorId } = useAuth();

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
        predicate: sortBy || "",
        reverse,
      },
    }),
    [page, rowsPerPage, debouncedSearch, sortBy, reverse],
  );

  const { data, isFetching, isError } = useAllVendorProductsQuery(
    vendorId,
    payload,
  );
  const vendorProducts = data?.items || [];

  useEffect(() => {
    if (data?.numberOfPages > 0 && page > data?.numberOfPages) {
      setPage(data?.numberOfPages);
    }
  }, [data?.numberOfPages, page]);
  const assignedProductIds = useMemo(
    () => new Set(vendorProducts.map((vp) => vp.productId)),
    [vendorProducts],
  );

  return {
    vendorProducts,
    assignedProductIds,
    search,
    sortBy,
    reverse,
    setSearch,
    setSortBy,
    setReverse,
    isFetching,
    isError,
    page,
    setPage,
    totalPages: data?.numberOfPages,
  };
}
