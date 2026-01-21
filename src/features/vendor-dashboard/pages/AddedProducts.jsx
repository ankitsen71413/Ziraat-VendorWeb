
import { useEffect, useState } from "react";
import TopHeader from "../components/DashboardHeader";
import { useNavigate } from "react-router-dom";
import ProductTable from "@/features/add-products/components/ProductTable";
import Modal from "@/components/shared/Modal";
import ProductForm from "@/features/add-products/components/ProductForm";
import { useDeleteProductMutation } from "@/hooks/useProductsQuery";
import MobileVendorTabs from "../components/MobileVendorTabs";
import PageWrapper from "@/components/shared/VendorWrapper";

export default function AddedProducts() {
  const [items, setItems] = useState([]);

  const [openModal, setOpenModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [editProduct, setEditProduct] = useState(null);

  const navigate = useNavigate();

 
  const { mutateAsync: deleteProductApi, isPending: deleting } =
    useDeleteProductMutation();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("addedProducts")) || [];
    setItems(saved);
  }, []);

  const updateLocalStorage = (updatedItems) => {
    localStorage.setItem("addedProducts", JSON.stringify(updatedItems));
  };

 
  const handleDelete = async (productId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    if (!productId) {
      alert("Product id not found!");
      return;
    }

    try {
     
      await deleteProductApi(productId);

      
      const updated = items.filter((item) => item.productId !== productId);

      setItems(updated);
      updateLocalStorage(updated);

      alert("Product deleted successfully ");
    } catch (error) {
      console.log("Delete error:", error);
      alert("Delete failed ");
    }
  };

  const handleEdit = (index) => {
    const product = items[index];
    setEditIndex(index);
    setEditProduct(product);
    setOpenModal(true);
  };

  const handleUpdateProduct = (updatedData) => {
    const updated = [...items];

    updated[editIndex] = {
      ...updated[editIndex],
      ...updatedData,
    };

    setItems(updated);
    updateLocalStorage(updated);

    alert("Product updated successfully ");

    setOpenModal(false);
    setEditIndex(null);
    setEditProduct(null);
  };

  const handleAdd = () => {
    navigate("/all-products");
  };

  return (
  <PageWrapper>
      <div className="min-h-screen flex bg-[var(--color-white)]">
      <div className="flex-1 flex flex-col">
        <TopHeader />

        <main className="flex-1 lg:mt-10 overflow-y-auto">
          <div className="space-y-6">
            <ProductTable
              items={items}
              onEdit={handleEdit}
              onDelete={(index) => {
                const product = items[index];
                const id = product?.productId || product?._id;
                handleDelete(id);
              }}
              onAdd={handleAdd}
              deleting={deleting}
            />
          </div>

          <Modal
            open={openModal}
            onClose={() => {
              setOpenModal(false);
              setEditIndex(null);
              setEditProduct(null);
            }}
            title="Edit Product"
          >
            {editProduct && (
              <ProductForm
                initialData={editProduct}
                onSubmit={handleUpdateProduct}
              />
            )}
          </Modal>
        </main>
         <MobileVendorTabs />
      </div>
    </div>
  </PageWrapper>
  );
}
