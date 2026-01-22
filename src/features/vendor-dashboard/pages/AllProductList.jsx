import { useMemo, useState } from "react";
import TopHeader from "../components/DashboardHeader";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import Modal from "@/components/shared/Modal";
import ProductForm from "@/features/add-products/components/ProductForm";
import {
  useAddVendorProductMutation,
  useAllProductsQuery,
} from "@/hooks/useProductsQuery";
import ContentWrapper from "@/components/shared/ContentWrapper";
import SecondarySearchBar from "@/components/shared/SecondarySearchBar";

export default function AllProductList() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [openModal, setOpenModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const rowsPerPage = 10;

  /**
   * =============================
   * GRID API PAYLOAD (IMPORTANT)
   * =============================
   */
  const payload = useMemo(() => {
    return {
      pagination: {
        start: (page - 1) * rowsPerPage,
        number: rowsPerPage,
      },
      search: search
        ? {
            predicateObject: {
              title: [search],
            },
          }
        : null,
      sort: {
        predicate: "createdAt",
        reverse: true,
      },
    };
  }, [page, search]);

  /**
   * =============================
   * API CALL
   * =============================
   */
  const { data, isLoading, isError } = useAllProductsQuery(payload);

  /**
   * =============================
   * NORMALIZE GRID RESPONSE
   * =============================
   */
  const products = useMemo(() => {
    if (Array.isArray(data?.data)) return data.data;
    return [];
  }, [data]);

  const totalItems = data?.pagination?.totalItemCount || 0;
  const totalPages = data?.pagination?.numberOfPages || 1;

  /**
   * =============================
   * ADD PRODUCT MUTATION
   * =============================
   */
  const { mutate: addProductApi, isPending: adding } =
    useAddVendorProductMutation();

  const handleOpenPopup = (product) => {
    setSelectedProduct({
      productId: product._id,
      title: product.title,
      description: product.description,
      image: product?.photos?.[0] || "",
      perks: product.perks || [],
      extraInfo: product.extraInfo || "",
      price: "",
      discountPrice: "",
      quantity: "",
    });
    setOpenModal(true);
  };

  const handleSaveProduct = (formData) => {
    addProductApi(
      {
        productId: formData.productId,
        price: formData.price,
        discountPrice: formData.discountPrice,
        quantity: formData.quantity,
      },
      {
        onSuccess: () => {
          alert("Product added successfully");
          setOpenModal(false);
          setSelectedProduct(null);
        },
        onError: () => {
          alert("Failed to add product");
        },
      },
    );
  };

  return (
    <div className="min-h-screen bg-[var(--color-black-hover)]/20">
      <div className="flex flex-col min-h-screen">
        <TopHeader />

        <ContentWrapper>
          <main className="flex-1 w-full py-6 sm:py-8">
            <div className="max-w-7xl mx-auto space-y-6">
              {/* HEADER */}
              <div className="bg-[var(--color-white)] rounded-3xl p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-bold">Product List</h1>
                    <p className="text-sm text-gray-500">
                      Browse products and add them to your profile
                    </p>
                  </div>

                  <SecondarySearchBar
                    value={search}
                    onChange={(value) => {
                      setPage(1);
                      setSearch(value);
                    }}
                  />
                </div>
              </div>

              {/* ERROR */}
              {isError && (
                <div className="bg-white rounded-3xl p-10 text-center">
                  <p className="text-red-500 font-semibold">
                    Failed to load products
                  </p>
                </div>
              )}

              {/* LOADING */}
              {isLoading && (
                <div className="bg-white rounded-3xl p-10 text-center">
                  <p className="font-semibold">Loading products...</p>
                </div>
              )}

              {/* EMPTY */}
              {!isLoading && !isError && products.length === 0 && (
                <div className="bg-white rounded-3xl p-10 text-center">
                  <p className="font-semibold">No products found</p>
                </div>
              )}

              {/* TABLE */}
              {!isLoading && !isError && products.length > 0 && (
                <div className="hidden lg:block bg-white rounded-3xl overflow-hidden">
                  <table className="w-full table-fixed">
                    <thead className="bg-gray-100">
                      <tr className="text-left text-xs uppercase">
                        <th className="px-4 py-3 w-[80px]">Photo</th>
                        <th className="px-4 py-3 w-[200px]">ID</th>
                        <th className="px-4 py-3 w-[220px]">Title</th>
                        <th className="px-4 py-3">Description</th>
                        <th className="px-4 py-3 w-[140px]">Stock</th>
                        <th className="px-4 py-3 w-[160px] text-right">
                          Action
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {products.map((product, index) => {
                        const img =
                          product?.photos?.[0] || "/assets/images/no-image.png";

                        return (
                          <tr
                            key={product._id}
                            className={`border-t ${
                              index % 2 === 0 ? "bg-white" : "bg-gray-50"
                            }`}
                          >
                            <td className="px-4 py-3">
                              <img
                                src={img}
                                alt={product.title}
                                className="h-12 w-12 object-contain"
                              />
                            </td>
                            <td className="px-4 py-3 text-sm font-semibold">
                              {product._id}
                            </td>
                            <td className="px-4 py-3 font-semibold">
                              {product.title}
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-600 line-clamp-2">
                              {product.description}
                            </td>
                            <td className="px-4 py-3">
                              <span
                                className={`text-xs font-semibold ${
                                  product.inStock
                                    ? "text-green-600"
                                    : "text-red-500"
                                }`}
                              >
                                {product.inStock ? "In Stock" : "Out of Stock"}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <button
                                onClick={() => handleOpenPopup(product)}
                                disabled={!product.inStock || adding}
                                className={`px-4 py-2 rounded-xl text-sm font-semibold ${
                                  product.inStock
                                    ? "bg-primary text-white"
                                    : "bg-gray-300 cursor-not-allowed"
                                }`}
                              >
                                <Plus size={14} className="inline mr-1" />
                                Add
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {/* PAGINATION */}
              {!isLoading && !isError && totalPages > 1 && (
                <div className="flex justify-between items-center bg-white p-4 rounded-3xl">
                  <p className="text-sm">
                    Showing{" "}
                    <strong>
                      {(page - 1) * rowsPerPage + 1}–
                      {Math.min(page * rowsPerPage, totalItems)}
                    </strong>{" "}
                    of <strong>{totalItems}</strong>
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setPage((p) => Math.max(p - 1, 1))}
                      disabled={page === 1}
                      className="px-4 py-2 border rounded-xl"
                    >
                      <ChevronLeft size={16} />
                    </button>

                    <span className="font-semibold">
                      {page} / {totalPages}
                    </span>

                    <button
                      onClick={() =>
                        setPage((p) => Math.min(p + 1, totalPages))
                      }
                      disabled={page === totalPages}
                      className="px-4 py-2 border rounded-xl"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* MODAL */}
            <Modal
              open={openModal}
              onClose={() => {
                setOpenModal(false);
                setSelectedProduct(null);
              }}
              title="Add Product"
            >
              {selectedProduct && (
                <ProductForm
                  initialData={selectedProduct}
                  onSubmit={handleSaveProduct}
                />
              )}
            </Modal>
          </main>
        </ContentWrapper>
      </div>
    </div>
  );
}
