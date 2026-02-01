import TopHeader from "../components/DashboardHeader";
import ContentWrapper from "@/components/shared/ContentWrapper";
import Modal from "@/components/shared/Modal";
import { Package, Plus } from "lucide-react";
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
import { useAdminProducts } from "../products/hooks/useAdminProducts";
import { useVendorProducts } from "../products/hooks/useVendorProducts";
import VendorNoProducts from "../products/components/VendorNoProducts";
import { useAuth } from "@/providers/AuthContext";
import Pagination from "../products/components/Pagination";
import SectionHeader from "../components/SectionHeader";

export default function AddedProducts() {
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
  const { vendorId } = useAuth();

  const {
    products,
    search: adminSearch,
    sortBy: adminSortBy,
    reverse: adminReverse,
    setSearch: setAdminSearch,
    setSortBy: setAdminSortBy,
    setReverse: setAdminReverse,
    isFetching: isAdminFetching,
  } = useAdminProducts();

  const {
    vendorProducts,
    assignedProductIds,
    search: vendorSearch,
    sortBy: vendorSortBy,
    reverse: vendorReverse,
    setSearch: setVendorSearch,
    setSortBy: setVendorSortBy,
    setReverse: setVendorReverse,
    isFetching: isVendorFetching,
    page,
    setPage,
    totalPages,
  } = useVendorProducts();
  console.log(totalPages, "lllll");

  // const isVendorSearchActive = vendorSearch.trim().length > 0;

  const assignVendorProduct = async (data) => {
    console.log(data, "add product");
    try {
      await addVendorProduct({
        vendorId,
        payload: data,
      });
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
      await updateProduct({ vendorId, payload: data });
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
      await deleteProduct({
        vendorId,
        id: productToDelete.id,
      });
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

  // if (isVendorFetching) {
  //   return <Spinner />;
  // }
  const isVendorSearchActive = vendorSearch.trim().length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* {isVendorFetching && (
        <div className="flex items-center justify-center py-24">
          <Spinner />
        </div>
      )} */}

      {/* {isVendorSearchActive && ( */}
      <SectionHeader
        title="Products"
        description="Manage, add, and update your products"
        icon={<Package size={16} />}
        onIconClick={() => navigate("/vendor-products")}
      />
      <div className="w-full flex items-center justify-end">
        <ProductFilters
          search={vendorSearch}
          onSearch={setVendorSearch}
          sortBy={vendorSortBy}
          onSortChange={setVendorSortBy}
          reverse={vendorReverse}
          onReverseToggle={() => setVendorReverse(!vendorReverse)}
          isFetching={isVendorFetching}
          nameSortKey="ProductName"
        />
      </div>
      {/* )} */}

      {isVendorFetching && (
        <div className="flex justify-center py-4">
          <Spinner />
        </div>
      )}

      {!isVendorFetching &&
        (() => {
          if (!vendorProducts.length && !isVendorSearchActive) {
            return (
              <VendorNoProducts onAddProduct={() => setFiltersOpen(true)} />
            );
          }

          if (!vendorProducts.length && isVendorSearchActive) {
            return (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <h3 className="text-lg font-semibold text-gray-900">
                  No products found
                </h3>
                <p className="text-sm text-gray-500 mt-2">
                  Try adjusting your search or filters
                </p>

                {/* <button
                  onClick={() => setVendorSearch("")}
                  className="mt-6 text-sm text-primary underline"
                >
                  Clear search
                </button> */}
              </div>
            );
          }

          return (
            <>
              <ProductTable
                products={vendorProducts}
                onEdit={openUpdateForm}
                onRemove={openDeleteModal}
              />

              <ProductMobileList
                products={vendorProducts}
                onEdit={openUpdateForm}
                onRemove={openDeleteModal}
              />
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
                show={vendorProducts.length > 0}
              />
              <button
                onClick={() => setFiltersOpen(true)}
                className="fixed bottom-28 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg z-50"
                aria-label="Add product"
              >
                <Plus size={28} />
              </button>
            </>
          );
        })()}

      <Modal open={filtersOpen} onClose={closeFilters} title="Select Product">
        <div className="flex flex-col gap-4 h-full">
          <ProductFilters
            search={adminSearch}
            onSearch={setAdminSearch}
            sortBy={adminSortBy}
            onSortChange={setAdminSortBy}
            reverse={adminReverse}
            onReverseToggle={() => setAdminReverse(!adminReverse)}
            isFetching={isAdminFetching}
            nameSortKey="Name"
          />

          <div className="flex-1 space-y-2 overflow-y-auto max-h-[420px]">
            {products.map((product) => {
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

      <Modal open={updateOpen} onClose={closeUpdateForm} title="Update Product">
        {selectedProduct && (
          <UpdateProductForm
            initialData={selectedProduct}
            onSubmit={updateVendorProduct}
          />
        )}
      </Modal>

      <ConfirmDeleteModal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={confirmDeleteProduct}
        itemName={productToDelete?.productName}
        loading={deleting}
      />
    </div>
  );
}
