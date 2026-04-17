// // import { useAllVendorProductsQuery } from "@/hooks/useProductsQuery";
// // import { useMemo, useState } from "react";
// // import { useDebounce } from "@/hooks/useDebounce";
// // import { useAuth } from "@/providers/AuthContext";
// // import { useEffect } from "react";

// // export function useVendorProducts() {
// //   const [search, setSearch] = useState("");
// //   const [sortBy, setSortBy] = useState("ProductName");
// //   const [reverse, setReverse] = useState(true);
// //   const [page, setPage] = useState(1);

// //   const { vendorId } = useAuth();

// //   const rowsPerPage = 10;
// //   const debouncedSearch = useDebounce(search);

// //   const payload = useMemo(
// //     () => ({
// //       pagination: {
// //         start: (page - 1) * rowsPerPage,
// //         number: rowsPerPage,
// //       },
// //       search: {
// //         predicateObject: {
// //           Name: debouncedSearch || null,
// //           IsPublished: true,
// //         },
// //       },
// //       sort: {
// //         predicate: sortBy || "",
// //         reverse,
// //       },
// //     }),
// //     [page, rowsPerPage, debouncedSearch, sortBy, reverse],
// //   );

// //   const { data, isFetching, isError } = useAllVendorProductsQuery(
// //     vendorId,
// //     payload,
// //   );
// //   const vendorProducts = data?.items || [];
// //     useEffect(() => {
// //     if (!vendorProducts.length) return;

// //     setAssignedProductIds((prev) => {
// //       const next = new Set(prev);
// //       vendorProducts.forEach((vp) => next.add(vp.productId));
// //       return next;
// //     });
// //   }, [vendorProducts]);

// //   // ✅ RESET when vendor changes
// //   useEffect(() => {
// //     setAssignedProductIds(new Set());
// //     setPage(1);
// //   }, [vendorId]);

// //   useEffect(() => {
// //     if (data?.numberOfPages > 0 && page > data?.numberOfPages) {
// //       setPage(data?.numberOfPages);
// //     }
// //   }, [data?.numberOfPages, page]);
// //   const assignedProductIds = useMemo(
// //     () => new Set(vendorProducts.map((vp) => vp.productId)),
// //     [vendorProducts],
// //   );

// //   return {
// //     vendorProducts,
// //     assignedProductIds,
// //     search,
// //     sortBy,
// //     reverse,
// //     setSearch,
// //     setSortBy,
// //     setReverse,
// //     isFetching,
// //     isError,
// //     page,
// //     setPage,
// //     totalPages: data?.numberOfPages,
// //   };
// // }
// import { useEffect, useMemo, useState } from "react";
// import { useDebounce } from "@/hooks/useDebounce";
// import { useAllVendorProductsQuery } from "@/hooks/useProductsQuery";
// import { useAuth } from "@/providers/AuthContext";

// export function useVendorProducts() {
//   const [search, setSearch] = useState("");
//   const [sortBy, setSortBy] = useState("ProductName");
//   const [reverse, setReverse] = useState(true);
//   const [page, setPage] = useState(1);

//   // ✅ GLOBAL assigned product ids (NOT page-based)
//   const [assignedProductIds, setAssignedProductIds] = useState(new Set());

//   const rowsPerPage = 10;
//   const debouncedSearch = useDebounce(search);
//   const { vendorId } = useAuth();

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

//   const vendorProducts = data?.items || [];

//   // ✅ ACCUMULATE assigned product ids across pages
//   useEffect(() => {
//     if (!vendorProducts.length) return;

//     setAssignedProductIds((prev) => {
//       const next = new Set(prev);
//       vendorProducts.forEach((vp) => next.add(vp.productId));
//       return next;
//     });
//   }, [vendorProducts]);

//   // ✅ RESET when vendor changes
//   useEffect(() => {
//     setAssignedProductIds(new Set());
//     setPage(1);
//   }, [vendorId]);

//   // ✅ SAFETY: page overflow
//   useEffect(() => {
//     if (data?.numberOfPages > 0 && page > data?.numberOfPages) {
//       setPage(data.numberOfPages);
//     }
//   }, [data?.numberOfPages, page]);

//   return {
//     vendorProducts,
//     assignedProductIds, // 👈 USE THIS EVERYWHERE
//     search,
//     sortBy,
//     reverse,
//     setSearch,
//     setSortBy,
//     setReverse,
//     isFetching,
//     isError,
//     page,
//     setPage,
//     totalPages: data?.numberOfPages,
//   };
// }
import { useEffect, useMemo, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { useAllVendorProductsQuery } from "@/hooks/useProductsQuery";
import { useAuth } from "@/providers/AuthContext";

// export function useVendorProducts() {
//   const [search, setSearch] = useState("");
//   const [sortBy, setSortBy] = useState("ProductName");
//   const [reverse, setReverse] = useState(true);
//   const [page, setPage] = useState(1);

//   const [assignedProductIds, setAssignedProductIds] = useState(new Set());

//   const rowsPerPage = 10;
//   const debouncedSearch = useDebounce(search);
//   const { vendorId } = useAuth();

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

//   const vendorProducts = data?.items || [];

//   // ✅ Accumulate assigned product IDs across pages
//   useEffect(() => {
//     if (!vendorProducts.length) return;
//     setAssignedProductIds((prev) => {
//       const next = new Set(prev);
//       vendorProducts.forEach((vp) => next.add(vp.productId));
//       return next;
//     });
//   }, [vendorProducts]);

//   // ✅ Reset when vendor changes
//   useEffect(() => {
//     setAssignedProductIds(new Set());
//     setPage(1);
//   }, [vendorId]);

//   // ✅ Safety: page overflow
//   useEffect(() => {
//     if (data?.numberOfPages > 0 && page > data?.numberOfPages) {
//       setPage(data.numberOfPages);
//     }
//   }, [data?.numberOfPages, page]);

//   // ✅ Determine if we are actively searching
//   const isSearching = debouncedSearch.trim().length > 0;

//   return {
//     vendorProducts,
//     assignedProductIds,
//     search,
//     sortBy,
//     reverse,
//     setSearch,
//     setSortBy,
//     setReverse,
//     isFetching,
//     isSearching, // 👈 new flag for conditional loaders
//     isError,
//     page,
//     setPage,
//     totalPages: data?.numberOfPages,
//   };
// }
export function useVendorProducts() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("ProductName");
  const [reverse, setReverse] = useState(true);
  const [page, setPage] = useState(1);

  const rowsPerPage = 10;
  const debouncedSearch = useDebounce(search);
  const { vendorId } = useAuth();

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

  const assignedProductIds = useMemo(
    () => new Set(vendorProducts.map((vp) => vp.productId)),
    [vendorProducts],
  );

  const isSearching = debouncedSearch.trim().length > 0;

  console.log(vendorProducts, "vendor products...");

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
    isSearching,
    isError,
    page,
    setPage,
    totalPages: data?.numberOfPages,
  };
}
