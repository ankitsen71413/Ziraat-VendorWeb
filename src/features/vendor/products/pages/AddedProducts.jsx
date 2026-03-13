// import TopHeader from "../components/DashboardHeader";
// import ContentWrapper from "@/components/shared/ContentWrapper";
// import Modal from "@/components/shared/Modal";
// import { Package, Plus } from "lucide-react";
// import ProductFilters from "../products/components/ProductFilters";
// import ProductSearchItem from "../products/components/ProductSearchItem";
// import ProductTable from "../products/components/ProductTable";

// import AddProductForm from "../products/components/AddProductForm";
// import UpdateProductForm from "../products/components/UpdateProductForm";
// import { useState } from "react";
// import Spinner from "@/components/ui/Spinner";
// import {
//   useAddVendorProductMutation,
//   useDeleteProductMutation,
//   useUpdateProductMutation,
// } from "@/hooks/useProductsQuery";
// import { toast } from "react-toastify";
// import ConfirmDeleteModal from "@/components/shared/ConfirmDeleteModal";
// import { useAdminProducts } from "../products/hooks/useAdminProducts";
// import { useVendorProducts } from "../products/hooks/useVendorProducts";
// import VendorNoProducts from "../products/components/VendorNoProducts";
// import { useAuth } from "@/providers/AuthContext";
// import Pagination from "../products/components/Pagination";
// import SectionHeader from "../components/SectionHeader";
// import ProductSearch from "../products/components/ProductSearch";

// export default function AddedProducts() {
//   /* ---------------- MODAL STATE ---------------- */
//   const [filtersOpen, setFiltersOpen] = useState(false);
//   const [addOpen, setAddOpen] = useState(false);
//   const [updateOpen, setUpdateOpen] = useState(false);
//   const [deleteOpen, setDeleteOpen] = useState(false);
//   const [productToDelete, setProductToDelete] = useState(null);
//   const [deleting, setDeleting] = useState(false);
//   const [selectedProduct, setSelectedProduct] = useState(null);

//   const { mutateAsync: addVendorProduct } = useAddVendorProductMutation();
//   const { mutateAsync: updateProduct } = useUpdateProductMutation();
//   const { mutateAsync: deleteProduct } = useDeleteProductMutation();
//   const { vendorId } = useAuth();

//   /* ---------------- ADMIN PRODUCTS ---------------- */
//   const {
//     products,
//     search: adminSearch,
//     sortBy: adminSortBy,
//     reverse: adminReverse,
//     setSearch: setAdminSearch,
//     setSortBy: setAdminSortBy,
//     setReverse: setAdminReverse,
//     isFetching: isAdminFetching,
//   } = useAdminProducts();

//   /* ---------------- VENDOR PRODUCTS ---------------- */
//   const {
//     vendorProducts,
//     assignedProductIds,
//     search: vendorSearch,
//     sortBy: vendorSortBy,
//     reverse: vendorReverse,
//     setSearch: setVendorSearch,
//     setSortBy: setVendorSortBy,
//     setReverse: setVendorReverse,
//     isFetching: isVendorFetching,
//     page,
//     setPage,
//     totalPages,
//   } = useVendorProducts();

//   const isVendorSearchActive = vendorSearch.trim().length > 0;

//   /* ---------------- CRUD ---------------- */
//   const assignVendorProduct = async (data) => {
//     try {
//       await addVendorProduct({ vendorId, payload: data });
//       closeAddForm();
//       toast.success("Product added successfully");
//     } catch {
//       closeAddForm();
//       toast.error("Failed to add product");
//     }
//   };

//   const updateVendorProduct = async (data) => {
//     try {
//       await updateProduct({ vendorId, payload: data });
//       closeUpdateForm();
//       toast.success("Product updated successfully");
//     } catch {
//       closeUpdateForm();
//       toast.error("Failed to update product");
//     }
//   };

//   const confirmDeleteProduct = async () => {
//     if (!productToDelete) return;
//     setDeleting(true);

//     try {
//       await deleteProduct({ vendorId, id: productToDelete.id });
//       toast.success("Product deleted successfully");
//     } catch {
//       toast.error("Failed to delete product");
//     } finally {
//       setDeleting(false);
//       setDeleteOpen(false);
//       setProductToDelete(null);
//     }
//   };

//   /* ---------------- UI HELPERS ---------------- */
//   const closeFilters = () => setFiltersOpen(false);

//   const openAddForm = (product) => {
//     setFiltersOpen(false);
//     setSelectedProduct(product);
//     setAddOpen(true);
//   };

//   const closeAddForm = () => {
//     setAddOpen(false);
//     setSelectedProduct(null);
//   };

//   const openUpdateForm = (product) => {
//     setSelectedProduct(product);
//     setUpdateOpen(true);
//   };

//   const closeUpdateForm = () => {
//     setUpdateOpen(false);
//     setSelectedProduct(null);
//   };

//   const openDeleteModal = (product) => {
//     setProductToDelete(product);
//     setDeleteOpen(true);
//   };

//   return (
//     <ContentWrapper>
//       <div className="min-h-screen flex flex-col bg-[var(--color-white)]">
//         <SectionHeader
//           title="Products"
//           description="Manage, add, and update your products"
//           // icon={<Package size={16} />}
//         />

//         {/* FILTER BAR */}
//         {/* <div className="w-full flex items-center justify-end">
//           <ProductSearch
//             search={vendorSearch}
//             onSearch={setVendorSearch}
//             sortBy={vendorSortBy}
//             onSortChange={setVendorSortBy}
//             reverse={vendorReverse}
//             onReverseToggle={() => setVendorReverse(!vendorReverse)}
//             isFetching={isVendorFetching}
//             nameSortKey="ProductName"
//           />
//         </div> */}

//         <div className="w-full flex items-center justify-end">
//           <ProductSearch
//             search={vendorSearch}
//             onSearch={setVendorSearch}
//             sortBy={vendorSortBy}
//             onSortChange={setVendorSortBy}
//             reverse={vendorReverse}
//             onReverseToggle={() => setVendorReverse(!vendorReverse)}
//             isFetching={isVendorFetching}
//             nameSortKey="ProductName"
//           />
//         </div>

//         {/* LOADER */}
//         {/* {isVendorFetching && (
//           <div className="flex justify-center py-4">
//             <Spinner />
//           </div>
//         )} */}

//         {/* CONTENT */}
//         {!isVendorFetching &&
//           (() => {
//             if (!vendorProducts.length && !isVendorSearchActive) {
//               return (
//                 <VendorNoProducts onAddProduct={() => setFiltersOpen(true)} />
//               );
//             }

//             if (!vendorProducts.length && isVendorSearchActive) {
//               return (
//                 <div className="flex flex-col items-center justify-center py-24">
//                   <h3 className="text-lg font-semibold">No products found</h3>
//                   <p className="text-sm text-[var(--color-black)] mt-2">
//                     Try adjusting your search
//                   </p>
//                 </div>
//               );
//             }

//             return (
//               <>
//                 {/*  UPDATED TABLE USAGE */}
//                 <ProductTable
//                   products={vendorProducts}
//                   sortBy={vendorSortBy}
//                   setSortBy={setVendorSortBy}
//                   reverse={vendorReverse}
//                   setReverse={setVendorReverse}
//                   onEdit={openUpdateForm}
//                   onRemove={openDeleteModal}
//                 />

//                 {/* <ProductMobileList
//                 products={vendorProducts}
//                 onEdit={openUpdateForm}
//                 onRemove={openDeleteModal}
//               /> */}
//                 {/* <ProductMobileList
//   products={vendorProducts}
//   onEdit={openUpdateForm}
//   onRemove={openDeleteModal}
//   sortBy={vendorSortBy}
//   setSortBy={setVendorSortBy}
//   reverse={vendorReverse}
//   setReverse={setVendorReverse}
// /> */}

//                 <Pagination
//                   page={page}
//                   totalPages={totalPages}
//                   onPageChange={setPage}
//                   show={vendorProducts.length > 0}
//                 />

//                 <button
//                   onClick={() => setFiltersOpen(true)}
//                   className="
//     fixed bottom-20 right-4 lg:right-12
//     w-12 h-12
//     flex items-center justify-center
//     bg-[var(--color-primary)]
//     text-[var(--color-white)]
//     rounded-full
//     shadow-xl
//     z-50
//     active:scale-95
//     transition
//   "
//                 >
//                   <Plus size={26} />
//                 </button>
//               </>
//             );
//           })()}

//         {/* MODALS */}
//         <Modal open={filtersOpen} onClose={closeFilters} title="Select Product">
//           <div className="flex flex-col h-full  ">
//             {/*  Sticky Filters */}
//             <div className="sticky top-0 z-30 bg-[var(--color-white)] pb-3 border-b border-[var(--color-gray)]">
//               <ProductFilters
//                 search={adminSearch}
//                 onSearch={setAdminSearch}
//                 sortBy={adminSortBy}
//                 onSortChange={setAdminSortBy}
//                 reverse={adminReverse}
//                 onReverseToggle={() => setAdminReverse(!adminReverse)}
//                 isFetching={isAdminFetching}
//                 nameSortKey="Name"
//               />
//             </div>

//             {/*  Scrollable Product List */}
//             <div
//               className="
//         flex-1
//         mt-2
//         max-h-[50vh]
//         md:max-h-[410px]
//         overflow-y-auto
//         space-y-2
//         pr-1
//        no-scrollbar
//       "
//             >
//               {products.map((product) => (
//                 <div
//                   key={product.id}
//                   className="
//             group
//             rounded-xl
//             border border-[var(--color-gray)]
//             bg-[var(--color-white)]
//             hover:bg-gray-50
//             hover:shadow-sm
//             active:scale-[0.99]
//             transition
//           "
//                 >
//                   <ProductSearchItem
//                     product={product}
//                     onSelect={openAddForm}
//                     disabled={assignedProductIds.has(product.id)}
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </Modal>

//         <Modal open={addOpen} onClose={closeAddForm} title="Add Product">
//           {selectedProduct && (
//             <AddProductForm
//               initialData={selectedProduct}
//               onSubmit={assignVendorProduct}
//             />
//           )}
//         </Modal>

//         <Modal
//           open={updateOpen}
//           onClose={closeUpdateForm}
//           title="Update Product"
//         >
//           {selectedProduct && (
//             <UpdateProductForm
//               initialData={selectedProduct}
//               onSubmit={updateVendorProduct}
//             />
//           )}
//         </Modal>

//         <ConfirmDeleteModal
//           open={deleteOpen}
//           onClose={() => setDeleteOpen(false)}
//           onConfirm={confirmDeleteProduct}
//           itemName={productToDelete?.productName}
//           loading={deleting}
//         />
//       </div>
//     </ContentWrapper>
//   );
// }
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

import AddProductForm from "../modals/AddProductForm";
import UpdateProductForm from "../modals/UpdateProductForm";

import {
  useAddVendorProductMutation,
  useDeleteProductMutation,
  useUpdateProductMutation,
} from "@/hooks/useProductsQuery";

import { useVendorProducts } from "../hooks/useVendorProducts";
import { useAdminProducts } from "../hooks/useAdminProducts";
import { useAuth } from "@/providers/AuthContext";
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

  const { mutateAsync: addVendorProduct } = useAddVendorProductMutation();
  const { mutateAsync: updateProduct } = useUpdateProductMutation();
  const { mutateAsync: deleteProduct } = useDeleteProductMutation();
  const { vendorId } = useAuth();

  /* ---------------- ADMIN PRODUCTS ---------------- */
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

  /* ---------------- VENDOR PRODUCTS ---------------- */
  const {
    vendorProducts,
    assignedProductIds,
    search: vendorSearch,
    sortBy: vendorSortBy,
    reverse: vendorReverse,
    setSearch: setVendorSearch,
    setSortBy: setVendorSortBy,
    setReverse: setVendorReverse,
    isFetching,
    isSearching, // loader only for search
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

  /* ---------------- RENDER ---------------- */
  return (
    <ContentWrapper>
      <div className="min-h-screen flex flex-col bg-[var(--color-white)]">
        <SectionHeader
          title="Products"
          description="Manage, add, and update your products"
        />

        {/* ---------------- SEARCH BAR ---------------- */}
        <div className="w-full flex items-center justify-end">
          <ProductSearch
            search={vendorSearch}
            onSearch={setVendorSearch}
            sortBy={vendorSortBy}
            onSortChange={setVendorSortBy}
            reverse={vendorReverse}
            onReverseToggle={() => setVendorReverse(!vendorReverse)}
            isFetching={isSearching} // only show loader during search
            nameSortKey="ProductName"
          />
        </div>

        {/* ---------------- CONTENT ---------------- */}
        {isFetching ? (
          <>
            {/* Keep table mounted */}
            <ProductTable
              products={vendorProducts}
              sortBy={vendorSortBy}
              setSortBy={setVendorSortBy}
              reverse={vendorReverse}
              setReverse={setVendorReverse}
              onEdit={openUpdateForm}
              onRemove={openDeleteModal}
            />

            {/* <div className="flex justify-center py-6">
              <Spinner />
            </div> */}
          </>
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
          </>
        )}

        {/* ---------------- MODALS ---------------- */}
        <Modal open={filtersOpen} onClose={closeFilters} title="Select Product">
          <div className="flex flex-col h-full">
            <div className="sticky top-0 z-30 bg-[var(--color-white)] pb-3 border-b border-[var(--color-gray)]">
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
            </div>

            <div className="flex-1 mt-2 max-h-[50vh] md:max-h-[410px] overflow-y-auto space-y-2 pr-1 no-scrollbar">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="group rounded-xl border border-[var(--color-gray)] bg-[var(--color-white)] hover:bg-gray-50 hover:shadow-sm active:scale-[0.99] transition"
                >
                  <ProductSearchItem
                    product={product}
                    onSelect={openAddForm}
                    disabled={assignedProductIds.has(product.id)}
                  />
                </div>
              ))}
            </div>
          </div>
        </Modal>

        {/* <Modal open={addOpen} onClose={closeAddForm} title="Add Product">
          {selectedProduct && (
            <AddProductForm
              initialData={selectedProduct}
              onSubmit={assignVendorProduct}
            />
          )}
        </Modal> */}
        <Modal open={addOpen} onClose={closeAddForm} title="Add Product">
          {selectedProduct && (
            <ProductForm
              mode="add"
              initialData={selectedProduct}
              onSubmit={assignVendorProduct}
              onClose={closeAddForm}
            />
          )}
        </Modal>
        <Modal
          open={updateOpen}
          onClose={closeUpdateForm}
          title="Update Product"
        >
          {selectedProduct && (
            <ProductForm
              mode="edit"
              initialData={selectedProduct}
              onSubmit={updateVendorProduct}
              onClose={closeUpdateForm}
            />
          )}
        </Modal>

        {/* <Modal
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
        </Modal> */}

        <ConfirmDeleteModal
          open={deleteOpen}
          onClose={() => setDeleteOpen(false)}
          onConfirm={confirmDeleteProduct}
          itemName={productToDelete?.productName}
          loading={deleting}
        />
      </div>
    </ContentWrapper>
  );
}
