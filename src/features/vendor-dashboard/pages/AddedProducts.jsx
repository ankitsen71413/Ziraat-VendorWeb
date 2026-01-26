import TopHeader from "../components/DashboardHeader";
import ContentWrapper from "@/components/shared/ContentWrapper";
import Modal from "@/components/shared/Modal";
import { Plus } from "lucide-react";
import { useAllProducts } from "../products/hooks/useAllProducts";
import ProductFilters from "../products/components/ProductFilters";
import ProductSearchItem from "../products/components/ProductSearchItem";
import ProductTable from "../products/components/ProductTable";
import ProductMobileList from "../products/components/ProductMobileList";
import AddProductForm from "../products/components/AddProductForm";
import UpdateProductForm from "../products/components/UpdateProductForm";
import { useState } from "react";
import Spinner from "@/components/ui/Spinner";
import {
  useAddVendorProductMutation,
  useDeleteProductMutation,
  useUpdateProductMutation,
} from "@/hooks/useProductsQuery";
import { toast } from "react-toastify";
import ConfirmDeleteModal from "@/components/shared/ConfirmDeleteModal";

export default function AddedProducts() {
  const {
    products,
    vendorProducts,
    isFetching,
    isError,
    search,
    sortBy,
    reverse,
    setSearch,
    setSortBy,
    setReverse,
    assignedProductIds,

    isPendingVendorProducts,
  } = useAllProducts();

  /* ---------------- MODAL STATE ---------------- */
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [updateOpen, setUpdateOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);

  const { mutateAsync: addVendorProduct } = useAddVendorProductMutation();
  const { mutateAsync: updateProduct } = useUpdateProductMutation();
  const { mutateAsync: deleteProduct } = useDeleteProductMutation();

  const assignVendorProduct = async (data) => {
    console.log(data, "add product");
    try {
      await addVendorProduct(data);
      closeAddForm();
      toast.success("Product added successfully");
    } catch (err) {
      closeAddForm();
      toast.error("Failed to add product");
    }
  };
  const updateVendorProduct = async (data) => {
    console.log(data, "update product");

    try {
      await updateProduct({ payload: data });
      closeUpdateForm();
      toast.success("Product updated successfully");
    } catch (err) {
      closeUpdateForm();
      toast.error("Failed to update product");
      console.error("Failed to update product:", err);
    }
  };

  const confirmDeleteProduct = async () => {
    if (!productToDelete) return;

    setDeleting(true);

    try {
      await deleteProduct(productToDelete.id);
      toast.success("Product deleted successfully");
    } catch (err) {
      toast.error("Failed to delete product");
    } finally {
      setDeleting(false);
      setDeleteOpen(false);
      setProductToDelete(null);
    }
  };

  const closeFilters = () => setFiltersOpen(false);

  const openAddForm = (product) => {
    setFiltersOpen(false);
    setSelectedProduct(product);
    setAddOpen(true);
  };

  const closeAddForm = () => {
    setAddOpen(false);
    setSelectedProduct(null);
  };

  const openUpdateForm = (product) => {
    console.log(product, "iiii");

    setSelectedProduct(product);
    setUpdateOpen(true);
  };

  const closeUpdateForm = () => {
    setUpdateOpen(false);
    setSelectedProduct(null);
  };
  const openDeleteModal = (product) => {
    setProductToDelete(product);
    setDeleteOpen(true);
  };

  /* ---------------- LOADING / ERROR ---------------- */
  if (isFetching || isPendingVendorProducts) {
    // return <Spinner />;
  }

  if (isError) {
    return <div className="p-6 text-red-600">Failed to load products</div>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopHeader />

      {/* DESKTOP TABLE */}
      <ProductTable
        products={vendorProducts}
        onEdit={openUpdateForm}
        onRemove={openDeleteModal}
      />

      {/* MOBILE LIST */}
      <ProductMobileList
        products={vendorProducts}
        onEdit={openUpdateForm}
        onRemove={openDeleteModal}
      />

      <ContentWrapper>
        <main className="relative py-6">
          {/* ADD BUTTON */}
          <button
            onClick={() => setFiltersOpen(true)}
            className="fixed bottom-28 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg"
          >
            <Plus size={28} />
          </button>

          <Modal
            open={filtersOpen}
            onClose={closeFilters}
            title="Select Product"
          >
            <div className="flex flex-col gap-4 h-full">
              {/* Centered Search + Filters */}
              <div className="flex justify-end">
                <div className="w-full flex items-center justify-end">
                  <ProductFilters
                    search={search}
                    onSearch={setSearch}
                    sortBy={sortBy}
                    onSortChange={setSortBy}
                    reverse={reverse}
                    onReverseToggle={() => setReverse(!reverse)}
                    isFetching={isFetching}
                  />
                </div>
              </div>

              {/* Product List */}
              <div className="flex-1 space-y-2 overflow-y-auto max-h-[420px]">
                {!isFetching &&
                  products.map((product) => {
                    const isAssigned = assignedProductIds.has(product.id);

                    return (
                      <ProductSearchItem
                        key={product.id}
                        product={product}
                        onSelect={openAddForm}
                        disabled={isAssigned}
                      />
                    );
                  })}
              </div>
            </div>
          </Modal>

          <Modal open={addOpen} onClose={closeAddForm} title="Add Product">
            {selectedProduct && (
              <AddProductForm
                initialData={selectedProduct}
                onSubmit={assignVendorProduct}
              />
            )}
          </Modal>

          <Modal
            open={updateOpen}
            onClose={closeUpdateForm}
            title="Update Product"
          >
            {selectedProduct && (
              <UpdateProductForm
                initialData={selectedProduct}
                onSubmit={updateVendorProduct}
              />
            )}
          </Modal>
        </main>
        <ConfirmDeleteModal
          open={deleteOpen}
          onClose={() => setDeleteOpen(false)}
          onConfirm={confirmDeleteProduct}
          itemName={productToDelete?.productName}
          loading={deleting}
        />
      </ContentWrapper>
    </div>
  );
}
