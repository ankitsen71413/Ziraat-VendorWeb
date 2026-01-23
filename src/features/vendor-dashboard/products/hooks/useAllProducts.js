import {
  useAddVendorProductMutation,
  useAllProductsQuery,
} from "@/hooks/useProductsQuery";
import { useMemo, useState } from "react";

export function useAllProducts() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [openModal, setOpenModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const rowsPerPage = 10;

  const payload = useMemo(
    () => ({
      pagination: {
        start: (page - 1) * rowsPerPage,
        number: rowsPerPage,
      },
      search: { predicateObject: {} },
      sort: { predicate: "", reverse: true },
    }),
    [page],
  );

  const { data, isLoading, isError } = useAllProductsQuery(payload);
  const { mutate, isPending } = useAddVendorProductMutation();

  const rawProducts = data?.items || [];

  const products = useMemo(() => {
    if (!search) return rawProducts;
    return rawProducts.filter((p) =>
      p.name?.toLowerCase().includes(search.toLowerCase()),
    );
  }, [rawProducts, search]);

  const openAddModal = (product) => {
    setSelectedProduct({
      productId: product.id,
      title: product.name,
      price: "",
      discountPrice: "",
      quantity: "",
    });
    setOpenModal(true);
  };

  const closeModal = () => {
    setOpenModal(false);
    setSelectedProduct(null);
  };

  const saveProduct = (formData) => {
    mutate(formData, { onSuccess: closeModal });
  };

  return {
    products,
    page,
    totalPages: data?.numberOfPages || 1,
    totalItems: data?.totalRecord || 0,
    isLoading,
    isError,
    isPending,
    openModal,
    selectedProduct,
    setPage,
    setSearch,
    openAddModal,
    closeModal,
    saveProduct,
  };
}
