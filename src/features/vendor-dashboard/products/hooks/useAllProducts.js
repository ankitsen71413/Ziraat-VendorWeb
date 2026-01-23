import {
  useAddVendorProductMutation,
  useAllProductsQuery,
} from "@/hooks/useProductsQuery";
import { useMemo, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";

export function useAllProducts() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("createdOn");
  const [reverse, setReverse] = useState(true);

  const [openModal, setOpenModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const rowsPerPage = 10;
  const debouncedSearch = useDebounce(search);
  // const payload = useMemo(
  //   () => ({
  //     pagination: {
  //       start: (page - 1) * rowsPerPage,
  //       number: rowsPerPage,
  //     },
  //     search: { predicateObject: {} },
  //     sort: { predicate: "", reverse: true },
  //   }),
  //   [page],
  // );

  const payload = useMemo(() => {
    return {
      pagination: {
        start: (page - 1) * rowsPerPage,
        number: rowsPerPage,
      },
      search: {
        predicateObject: {
          name: debouncedSearch ? [debouncedSearch] : [],
        },
      },
      sort: {
        predicate: sortBy,
        reverse: reverse,
      },
    };
  }, [page, rowsPerPage, debouncedSearch, sortBy, reverse]);

  const { data, isLoading, isFetching, isError } = useAllProductsQuery(payload);

  const { mutate, isPending } = useAddVendorProductMutation();

  const openAddModal = (product) => {
    if (!product) {
      setSelectedProduct(null); // STEP 1
      setSearch("");
      setPage(1);
      setOpenModal(true);
      return;
    }

    // STEP 2
    setSelectedProduct({
      productId: product.id,
      title: product.name,
      price: "",
      discountPrice: "",
      quantity: "",
    });
  };

  const closeModal = () => {
    setOpenModal(false);
    setSelectedProduct(null);
  };

  const saveProduct = (formData) => {
    mutate(formData, { onSuccess: closeModal });
  };

  return {
    products: data?.items || [],
    page,
    totalPages: data?.numberOfPages || 1,
    totalItems: data?.totalRecord || 0,

    // states
    search,
    sortBy,
    reverse,

    // setters
    setSearch,
    setPage,
    setSortBy,
    setReverse,

    // loading
    isLoading,
    isFetching,
    isError,
    isPending,

    // modal
    openModal,
    selectedProduct,
    openAddModal,
    closeModal,
    saveProduct,
  };
}
