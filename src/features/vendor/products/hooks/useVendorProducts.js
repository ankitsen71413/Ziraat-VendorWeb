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

export function useVendorProducts() {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("ProductName");
  const [reverse, setReverse] = useState(true);
  const [page, setPage] = useState(1);

  const rowsPerPage = 10;
  const debouncedSearch = useDebounce(search);
  const { vendorId } = useAuth();

  /* ---------------- PAYLOAD ---------------- */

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

  /* ---------------- QUERY ---------------- */

  const {
    data,
    isFetching,
    isError,
  } = useAllVendorProductsQuery(
    vendorId,
    payload,
  );

  const vendorProducts = data?.items || [];

  /* ---------------- FIXED ASSIGNED IDS ---------------- */

  // ✅ Always rebuild fresh set from latest data
  const assignedProductIds = useMemo(() => {

    if (!vendorProducts.length)
      return new Set();

    return new Set(
      vendorProducts.map(
        (vp) => vp.productId
      ),
    );

  }, [vendorProducts]);

  /* ---------------- RESET WHEN VENDOR CHANGES ---------------- */

  useEffect(() => {
    setPage(1);
  }, [vendorId]);

  /* ---------------- PAGE SAFETY ---------------- */

  useEffect(() => {

    if (
      data?.numberOfPages > 0 &&
      page > data?.numberOfPages
    ) {
      setPage(data.numberOfPages);
    }

  }, [data?.numberOfPages, page]);

  return {
    vendorProducts,
    assignedProductIds, // ✅ Always fresh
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