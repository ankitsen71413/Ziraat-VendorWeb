import TopHeader from "../components/DashboardHeader";
import { ChevronLeft, ChevronRight } from "lucide-react";

import ContentWrapper from "@/components/shared/ContentWrapper";
import SearchBar from "@/components/shared/SearchBar";
import Modal from "@/components/shared/Modal";
import ProductForm from "@/features/add-products/components/ProductForm";

import { useAllProducts } from "../products/hooks/useAllProducts";
import ProductTable from "../products/components/ProductTable";
import ProductMobileList from "../products/components/ProductMobileList";
import Spinner from "@/components/ui/Spinner";
import StateBox from "../products/components/NoProductState";
import NoProductsState from "../products/components/NoProductState";
import useScrollToTop from "@/hooks/useScrollToTop";

export default function AllProductList() {
  useScrollToTop();
  const {
    products,
    page,
    totalPages,
    totalItems,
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
  } = useAllProducts();

  if (isError || !products || isLoading) {
    return <Spinner />;
  }

  return (
    <div className="min-h-screen">
      <TopHeader />

      <ContentWrapper>
        <main className="py-6 space-y-6">
          <div className="bg-white py-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              {/* Left */}
              <div className="space-y-0.5">
                <h1 className="text-lg font-semibold text-gray-900">
                  Products
                </h1>
                <p className="text-sm text-gray-500">{totalItems} products</p>
              </div>

              {/* Right */}
              <div className="w-full md:w-[320px]">
                <SearchBar
                  placeholder="Search products"
                  onSearch={(value) => {
                    setPage(1);
                    setSearch(value);
                  }}
                />
              </div>
            </div>
          </div>

          {products.length === 0 && (
            <NoProductsState text="No matching products found" />
          )}

          {!isLoading && products.length > 0 && (
            <>
              <ProductTable
                products={products}
                onAdd={openAddModal}
                isPending={isPending}
              />

              <ProductMobileList products={products} onAdd={openAddModal} />
            </>
          )}
          {!isLoading && products.length > 0 && totalPages > 1 && (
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
