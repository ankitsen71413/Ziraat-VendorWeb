import { useState } from "react";
import { toast } from "react-toastify";
import { Package, Plus } from "lucide-react";

import TopHeader from "../../dashboard/components/DashboardHeader";
import SectionHeader from "../../dashboard/components/SectionHeader";
import ContentWrapper from "@/components/shared/ContentWrapper";
import Modal from "@/components/shared/Modal";
import ConfirmDeleteModal from "@/components/shared/ConfirmDeleteModal";
import Spinner from "@/components/ui/Spinner";

import ProductFilters from "../components/ProductFilters";
import ProductSearchItem from "../components/ProductSearchItem";
import ProductTable from "../components/ProductTable";
import ProductSearch from "../components/ProductSearch";
import Pagination from "../components/Pagination";
import VendorNoProducts from "../components/VendorNoProducts";

import {
  useAddVendorProductMutation,
  useDeleteProductMutation,
  useUpdateProductMutation,
} from "@/hooks/useProductsQuery";

import { useVendorProducts } from "../hooks/useVendorProducts";
import { useAdminProducts } from "../hooks/useAdminProducts";
import { useAuth } from "@/providers/AuthContext";
import { getProductById } from "@/services/product.service";
import ProductForm from "../modals/ProductForm";

export default function AddedProducts() {
  /* ---------------- MODAL STATE ---------------- */
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [updateOpen, setUpdateOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isAddDetailsLoading, setIsAddDetailsLoading] = useState(false);
  const [isEditDetailsLoading, setIsEditDetailsLoading] = useState(false);

  const { mutateAsync: addVendorProduct, isPending: isAddingProduct } =
    useAddVendorProductMutation();
  const { mutateAsync: updateProduct, isPending: isUpdatingProduct } =
    useUpdateProductMutation();
  const { mutateAsync: deleteProduct } = useDeleteProductMutation();
  const { vendorId } = useAuth();

  /* ---------------- ADMIN PRODUCTS ---------------- */
  const {
    products,
    search: adminSearch,
    brand: adminBrand,
    category: adminCategory,
    sortBy: adminSortBy,
    setSearch: setAdminSearch,
    setBrand: setAdminBrand,
    setCategory: setAdminCategory,
    setSortBy: setAdminSortBy,
    brands: adminBrands,
    categories: adminCategories,
    sortOptions: adminSortOptions,
    isFetching: isAdminFetching,
  } = useAdminProducts();

  /* ---------------- VENDOR PRODUCTS ---------------- */
  const {
    vendorProducts,
    assignedProductIds: vendorAssignedProductIds,
    search: vendorSearch,
    sortBy: vendorSortBy,
    reverse: vendorReverse,
    setSearch: setVendorSearch,
    setSortBy: setVendorSortBy,
    setReverse: setVendorReverse,
    isFetching,
    isError,
    error,
    isSearching,
    page,
    setPage,
    totalPages,
  } = useVendorProducts();

  const isVendorSearchActive = vendorSearch.trim().length > 0;

  /* ---------------- CRUD ---------------- */
  const assignVendorProduct = async (data) => {
    try {
      await addVendorProduct({ vendorId, payload: data });
      closeAddForm();
      toast.success("Product added successfully");
    } catch {
      closeAddForm();
      toast.error("Failed to add product");
    }
  };

  const updateVendorProduct = async (data) => {
    try {
      await updateProduct({ vendorId, payload: data });
      closeUpdateForm();
      toast.success("Product updated successfully");
    } catch {
      closeUpdateForm();
      toast.error("Failed to update product");
    }
  };

  const confirmDeleteProduct = async () => {
    if (!productToDelete) return;
    setDeleting(true);
    try {
      await deleteProduct({ vendorId, id: productToDelete.id });
      toast.success("Product deleted successfully");
    } catch {
      toast.error("Failed to delete product");
    } finally {
      setDeleting(false);
      setDeleteOpen(false);
      setProductToDelete(null);
    }
  };

  /* ---------------- UI HELPERS ---------------- */
  const closeFilters = () => setFiltersOpen(false);

  const openAddForm = async (product) => {
    setFiltersOpen(false);
    setSelectedProduct(null);
    setIsAddDetailsLoading(true);
    setAddOpen(true);
    try {
      const fullProduct = await getProductById(product.id);
      setSelectedProduct(fullProduct ? { ...product, ...fullProduct } : product);
    } catch {
      setSelectedProduct(product);
    } finally {
      setIsAddDetailsLoading(false);
    }
  };

  const closeAddForm = () => {
    if (isAddingProduct) return;
    setAddOpen(false);
    setIsAddDetailsLoading(false);
    setSelectedProduct(null);
  };

  const openUpdateForm = async (product) => {
    setFiltersOpen(false);
    setSelectedProduct(null);
    setIsEditDetailsLoading(true);
    setUpdateOpen(true);
    const catalogProductId = product?.productId || product?.id;
    if (catalogProductId) {
      try {
        const fullProduct = await getProductById(catalogProductId);
        setSelectedProduct({
          ...product,
          catalogVariations: fullProduct?.variations || product.variations || [],
        });
      } catch {
        setSelectedProduct({
          ...product,
          catalogVariations: product.variations || [],
        });
      } finally {
        setIsEditDetailsLoading(false);
      }
    } else {
      setSelectedProduct({
        ...product,
        catalogVariations: product?.variations || [],
      });
      setIsEditDetailsLoading(false);
    }
  };

  const closeUpdateForm = () => {
    if (isUpdatingProduct) return;
    setUpdateOpen(false);
    setIsEditDetailsLoading(false);
    setSelectedProduct(null);
  };

  const openDeleteModal = (product) => {
    setProductToDelete(product);
    setDeleteOpen(true);
  };

  return (
    <ContentWrapper>
      <div className="min-h-screen flex flex-col bg-[var(--color-white)]">
        {/* HEADER ROW — SectionHeader left, SearchBar right, same horizontal line */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
          <div className="shrink-0">
            <SectionHeader
              title="Products"
              description="Manage, add, and update your products"
            />
          </div>

          <div className="lg:ml-auto">
            <ProductSearch
              search={vendorSearch}
              onSearch={setVendorSearch}
              sortBy={vendorSortBy}
              onSortChange={setVendorSortBy}
              reverse={vendorReverse}
              onReverseToggle={() => setVendorReverse(!vendorReverse)}
              isFetching={isSearching}
              nameSortKey="ProductName"
            />
          </div>
        </div>

        {/* ---------------- CONTENT ---------------- */}
        {isFetching ? (
          <ProductTable
            products={vendorProducts}
            sortBy={vendorSortBy}
            setSortBy={setVendorSortBy}
            reverse={vendorReverse}
            setReverse={setVendorReverse}
            onEdit={openUpdateForm}
            onRemove={openDeleteModal}
            isLoading={true}
          />
        ) : isError ? (
          <div className="flex flex-col items-center justify-center py-24">
            <h3 className="text-lg font-semibold text-red-600">
              Failed to load products
            </h3>
            <p className="text-sm text-[var(--color-black)] mt-2">
              {error?.response?.data?.error ||
                error?.response?.data?.message ||
                error?.message ||
                "Please refresh the page or check the backend connection."}
              {error?.response?.status ? ` (HTTP ${error.response.status})` : ""}
            </p>
          </div>
        ) : vendorProducts.length === 0 && !isVendorSearchActive ? (
          <VendorNoProducts onAddProduct={() => setFiltersOpen(true)} />
        ) : vendorProducts.length === 0 && isVendorSearchActive ? (
          <div className="flex flex-col items-center justify-center py-24">
            <h3 className="text-lg font-semibold">No products found</h3>
            <p className="text-sm text-[var(--color-black)] mt-2">
              Try adjusting your search
            </p>
          </div>
        ) : (
          <>
            <ProductTable
              products={vendorProducts}
              sortBy={vendorSortBy}
              setSortBy={setVendorSortBy}
              reverse={vendorReverse}
              setReverse={setVendorReverse}
              onEdit={openUpdateForm}
              onRemove={openDeleteModal}
            />

            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
              show={vendorProducts.length > 0}
            />
          </>
        )}

        <button
          onClick={() => setFiltersOpen(true)}
          className="
            fixed bottom-20 right-4 lg:right-12
            w-12 h-12
            flex items-center justify-center
            bg-[var(--color-primary)]
            text-[var(--color-white)]
            rounded-full
            shadow-xl
            z-50
            active:scale-95
            transition
          "
        >
          <Plus size={26} />
        </button>

        <Modal open={filtersOpen} onClose={closeFilters} title="Select Product">
          <div className="flex flex-col h-full">
            <div className="sticky top-0 z-30 bg-[var(--color-white)] pb-3 border-b border-[var(--color-gray)]">
              <ProductFilters
                search={adminSearch}
                onSearch={setAdminSearch}
                brand={adminBrand}
                onBrandChange={setAdminBrand}
                category={adminCategory}
                onCategoryChange={setAdminCategory}
                sortBy={adminSortBy}
                onSortChange={setAdminSortBy}
                brands={adminBrands}
                categories={adminCategories}
                sortOptions={adminSortOptions}
              />
            </div>

            <div className="flex-1 mt-2 max-h-[50vh] md:max-h-[410px] overflow-y-auto space-y-2 pr-1 no-scrollbar">
              {isAdminFetching ? (
                <div className="flex items-center justify-center py-32">
                  <Spinner />
                </div>
              ) : products.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-32">
                  <h3 className="text-lg font-semibold">No products found</h3>
                  <p className="text-sm text-[var(--color-black)] mt-2">
                    Try adjusting your search, brand, or category filters
                  </p>
                </div>
              ) : (
                products.map((product) => (
                  <div
                    key={product.id}
                    className="group rounded-xl border border-[var(--color-gray)] bg-[var(--color-white)] hover:bg-gray-50 hover:shadow-sm active:scale-[0.99] transition"
                  >
                    <ProductSearchItem
                      product={product}
                      onSelect={openAddForm}
                      disabled={vendorAssignedProductIds.has(product.id)}
                    />
                  </div>
                ))
              )}
            </div>
          </div>
        </Modal>

        <Modal open={addOpen} onClose={closeAddForm} title="Add Product">
          {isAddDetailsLoading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-3">
              <Spinner />
              <span className="text-sm text-slate-500">
                Loading product details...
              </span>
            </div>
          ) : (
            selectedProduct && (
              <ProductForm
                mode="add"
                initialData={selectedProduct}
                onSubmit={assignVendorProduct}
                onClose={closeAddForm}
                isLoading={isAddingProduct}
              />
            )
          )}
        </Modal>

        <Modal
          open={updateOpen}
          onClose={closeUpdateForm}
          title="Update Product"
        >
          {isEditDetailsLoading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-3">
              <Spinner />
              <span className="text-sm text-slate-500">
                Loading product details...
              </span>
            </div>
          ) : (
            selectedProduct && (
              <ProductForm
                mode="edit"
                initialData={selectedProduct}
                onSubmit={updateVendorProduct}
                onClose={closeUpdateForm}
                isLoading={isUpdatingProduct}
              />
            )
          )}
        </Modal>

        <ConfirmDeleteModal
          open={deleteOpen}
          onClose={() => setDeleteOpen(false)}
          onConfirm={confirmDeleteProduct}
          itemName={productToDelete?.productName}
          loading={deleting}
          onAgree={confirmDeleteProduct}
        />
      </div>
    </ContentWrapper>
  );
}
