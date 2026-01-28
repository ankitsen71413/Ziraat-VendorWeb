// pages/AllProductList.tsx
import TopHeader from "../components/DashboardHeader";
import { ChevronLeft, ChevronRight } from "lucide-react";

import ContentWrapper from "@/components/shared/ContentWrapper";
import Modal from "@/components/shared/Modal";
import ProductForm from "@/features/add-products/components/ProductForm";

import ProductTable from "../products/components/ProductTable";
import ProductMobileList from "../products/components/ProductMobileList";
import Spinner from "@/components/ui/Spinner";
import NoProductsState from "../products/components/NoProductState";
import useScrollToTop from "@/hooks/useScrollToTop";
import ProductFilters from "../products/components/ProductFilters";
import { useAdminProducts } from "../products/hooks/useAdminProducts";

export default function AllProductList() {
  useScrollToTop();

  const {
    products,
    page,
    totalPages,
    totalItems,
    isLoading,
    isFetching,
    isError,
    isPending,
    openModal,
    selectedProduct,

    search,
    sortBy,
    reverse,

    setPage,
    setSearch,
    setSortBy,
    setReverse,

    openAddModal,
    closeModal,
    saveProduct,
  } = useAdminProducts();

  // if (isLoading && !products.length) {
  //   return <Spinner />;
  // }

  if (isError) {
    return <div className="p-6">Failed to load products</div>;
  }

  return (
    <div className="min-h-screen">
      <TopHeader />

      <ContentWrapper>
        <main className="py-6 space-y-6">
          {/* Header */}
          <div className="bg-white py-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-lg font-semibold">Products</h1>
                <p className="text-sm text-gray-500">{totalItems} products</p>
              </div>

              <ProductFilters
                search={search}
                sortBy={sortBy}
                reverse={reverse}
                isFetching={isFetching}
                onSearch={(v) => {
                  setPage(1);
                  setSearch(v);
                }}
                onSortChange={(v) => {
                  setPage(1);
                  setSortBy(v);
                }}
                onReverseToggle={() => {
                  setPage(1);
                  setReverse((r) => !r);
                }}
              />
            </div>
          </div>

          {/* Empty state */}
          {!isFetching && products.length === 0 && (
            <NoProductsState text="No matching products found" />
          )}

          {/* Table */}
          {products.length > 0 && (
            <>
              <ProductTable
                products={products}
                onAdd={openAddModal}
                isPending={isPending}
              />
              <ProductMobileList products={products} onAdd={openAddModal} />
            </>
          )}

          {/* Pagination */}
          {products.length > 0 && totalPages > 1 && (
            <div className="bg-white border rounded-2xl p-4 flex justify-between items-center">
              <span className="text-sm text-gray-500">
                Page {page} of {totalPages}
              </span>

              <div className="flex gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="p-2 border rounded-lg disabled:opacity-50"
                >
                  <ChevronLeft size={16} />
                </button>

                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="p-2 border rounded-lg disabled:opacity-50"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Modal */}
          <Modal
            open={openModal}
            onClose={closeModal}
            title="Add Product to Profile"
          >
            {selectedProduct && (
              <ProductForm
                initialData={selectedProduct}
                onSubmit={saveProduct}
              />
            )}
          </Modal>
        </main>
      </ContentWrapper>
    </div>
  );
}
