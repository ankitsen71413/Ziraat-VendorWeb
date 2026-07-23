// import {
//   useAllProductsQuery,
//   useAllVendorProductsQuery,
// } from "@/hooks/useProductsQuery";
// import { useMemo, useState } from "react";
// import { useDebounce } from "@/hooks/useDebounce";
// import { useAuth } from "@/providers/AuthContext";

// export function useAdminProducts(enabled = true) {
//   const [search, setSearch] = useState("");
//   const [sortBy, setSortBy] = useState("Name");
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

//   const { data, isFetching, isError } = useAllProductsQuery(payload, {
//     enabled,
//   });

//   const { data: vendorProducts } = useAllVendorProductsQuery({
//     vendorId,
//     pagination: { start: 0, number: 1000 },
//   });

//   const assignedProductIds = useMemo(
//     () => new Set(vendorProducts?.items?.map((vp) => vp.productId)),
//     [vendorProducts],
//   );

//   return {
//     products: data?.items || [],
//     assignedProductIds,
//     search,
//     sortBy,
//     reverse,
//     setSearch,
//     setSortBy,
//     setReverse,
//     isFetching,
//     isError,
//   };
// }

import {
  useAllProductsQuery,
  useAllVendorProductsQuery,
} from "@/hooks/useProductsQuery";
import { useMemo, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { useAuth } from "@/providers/AuthContext";

export function useAdminProducts(enabled = true) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("Name");
  const [reverse, setReverse] = useState(true);
  const { vendorId } = useAuth();

  const debouncedSearch = useDebounce(search);

  const payload = useMemo(
    () => ({
      pagination: {
        start: 0,
        number: 1000, // ✅ fetch all matching products in one call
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
    [debouncedSearch, sortBy, reverse],
  );

  const { data, isFetching, isError } = useAllProductsQuery(payload, {
    enabled,
  });

  // ✅ fixed: correct two-argument call signature (vendorId, payload)
  const { data: vendorProducts } = useAllVendorProductsQuery(vendorId, {
    pagination: { start: 0, number: 1000 },
  });

  const assignedProductIds = useMemo(
    () => new Set(vendorProducts?.items?.map((vp) => vp.productId)),
    [vendorProducts],
  );

  return {
    products: data?.items || [],
    assignedProductIds,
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
