import TopHeader from "../components/DashboardHeader";
import ContentWrapper from "@/components/shared/ContentWrapper";
import Modal from "@/components/shared/Modal";
import ProductForm from "@/features/add-products/components/ProductForm";
import Spinner from "@/components/ui/Spinner";
import { Plus, ArrowLeft } from "lucide-react";
import { useAllProducts } from "../products/hooks/useAllProducts";
import ProductFilters from "../products/components/ProductFilters";
import ProductSearchItem from "../products/components/ProductSearchItem";
import VendorNoProducts from "../products/components/VendorNoProducts";

export default function AddedProducts() {
  const {
    products,
    isFetching,
    isError,
    search,
    sortBy,
    reverse,
    setSearch,
    setSortBy,
    setReverse,
    openModal,
    selectedProduct,
    openAddModal,
    closeModal,
    saveProduct,
  } = useAllProducts();

  if (isError) {
    return <div className="p-6 text-red-600">Failed to load products</div>;
  }
  if (!isFetching && products.length === 0 && !search) {
    return <VendorNoProducts onAddProduct={() => openAddModal(null)} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopHeader />

      <ContentWrapper>
        <main className="relative py-6">
          {/* Floating Add Button */}
          <button
            onClick={() => openAddModal(null)}
            className="fixed bottom-28 right-6 flex items-center justify-center w-14 h-14 bg-[var(--color-primary)] text-white rounded-full shadow-lg hover:bg-[var(--color-primary-dark)] transition"
            title="Add Product"
          >
            <Plus size={28} />
          </button>
          {!isFetching && products.length === 0 && !search && (
            <VendorNoProducts onAddProduct={() => openAddModal(null)} />
          )}

          <Modal open={openModal} onClose={closeModal} title="Add Product">
            {!selectedProduct && (
              <div className="flex flex-col md:flex-row gap-4">
                {/* Filters */}
                <ProductFilters
                  search={search}
                  onSearch={setSearch}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  reverse={reverse}
                  onReverseToggle={() => setReverse(!reverse)}
                  isFetching={isFetching}
                />

                {/* Vertical Divider (Desktop only) */}
                <div className="hidden md:block w-px bg-gray-200" />

                {/* Product List */}
                <div className="flex-1 max-h-[420px] overflow-y-auto space-y-2">
                  {!isFetching && products.length === 0 && search && (
                    <p className="text-gray-500 text-center py-6">
                      No products found
                    </p>
                  )}

                  {!isFetching &&
                    products.map((product) => (
                      <ProductSearchItem
                        key={product.id}
                        product={product}
                        onSelect={openAddModal}
                      />
                    ))}
                </div>
              </div>
            )}

            {/* ================= STEP 2: PRODUCT FORM ================= */}
            {selectedProduct && (
              <div className="space-y-4">
                {/* Back Button */}
                <button
                  onClick={() => openAddModal(null)}
                  className="flex items-center gap-2 text-sm text-gray-600 hover:text-black"
                >
                  <ArrowLeft size={16} />
                  Back to product list
                </button>

                <ProductForm
                  initialData={selectedProduct}
                  onSubmit={(formData) => {
                    saveProduct(formData);
                  }}
                />
              </div>
            )}
          </Modal>
        </main>
      </ContentWrapper>
    </div>
  );
}
