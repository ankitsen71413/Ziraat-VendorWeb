import { useEffect, useState } from "react";
import TopHeader from "../components/DashboardHeader";
import ProductTable from "@/features/add-products/components/ProductTable";
import Modal from "@/components/shared/Modal";
import ProductForm from "@/features/add-products/components/ProductForm";
import { useNavigate } from "react-router-dom";
import { useQuickSearchProducts } from "@/hooks/useProductsQuery";
import {
  useAddVendorProductMutation,
  useDeleteProductMutation,
} from "@/hooks/useProductsQuery";

export default function AddedProducts() {
  const [items, setItems] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [searchTitle, setSearchTitle] = useState("");
  const [searchName, setSearchName] = useState("");

  const navigate = useNavigate();

  // Delete + Add mutations
  const { mutateAsync: deleteProductApi, isPending: deleting } =
    useDeleteProductMutation();
  const { mutate: addProductApi, isPending: adding } =
    useAddVendorProductMutation();

  // Quick search query
  const { data: searchResults, isLoading: searching } =
    useQuickSearchProducts(searchName);

  // Load saved products
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("addedProducts")) || [];
    setItems(saved);
  }, []);

  const updateLocalStorage = (updatedItems) => {
    localStorage.setItem("addedProducts", JSON.stringify(updatedItems));
  };

  const handleDelete = async (productId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete || !productId) return;

    try {
      await deleteProductApi(productId);
      const updated = items.filter((item) => item.productId !== productId);
      setItems(updated);
      updateLocalStorage(updated);
      alert("Product deleted successfully ✅");
    } catch (error) {
      console.log("Delete error:", error);
      alert("Delete failed ❌");
    }
  };

  const handleAddClick = () => {
    // Open modal to enter title
    setSearchTitle("");
    setEditProduct(null);
    setOpenModal(true);
    setSearchName(""); // reset search
  };

  // Debounce search
  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchName(searchTitle); // triggers query
    }, 300); // 300ms debounce

    return () => clearTimeout(handler);
  }, [searchTitle]);

  const handleSelectProduct = (product) => {
    // Pre-fill modal
    setEditProduct({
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
  };

  const handleSaveProduct = (formData) => {
    const payload = {
      productId: formData.productId,
      price: formData.price,
      discountPrice: formData.discountPrice,
      quantity: formData.quantity,
    };

    addProductApi(payload, {
      onSuccess: () => {
        alert("Product added successfully ✅");
        setOpenModal(false);

        const updated = [...items, formData];
        setItems(updated);
        updateLocalStorage(updated);
      },
      onError: (err) => {
        console.log("Add product error:", err);
        alert("Failed to add product ❌");
      },
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-white)]">
      <TopHeader />

      <main className="flex-1 overflow-y-auto p-6 lg:p-8">
        <ProductTable
          items={items}
          onEdit={(index) => {
            setEditProduct(items[index]);
            setOpenModal(true);
          }}
          onDelete={(index) => {
            const product = items[index];
            handleDelete(product?.productId || product?._id);
          }}
          onAdd={handleAddClick}
          deleting={deleting}
        />

        {/* Modal */}
        <Modal
          open={openModal}
          onClose={() => {
            setOpenModal(false);
            setEditProduct(null);
          }}
          title={editProduct ? "Edit Product" : "Add Product"}
        >
          {!editProduct && (
            <div className="space-y-4">
              <input
                type="text"
                value={searchTitle}
                onChange={(e) => setSearchTitle(e.target.value)}
                placeholder="Enter product title"
                className="w-full border p-2 rounded-lg"
              />

              {searching && <p>Searching...</p>}

              {searchResults?.length > 0 && (
                <ul className="max-h-60 overflow-y-auto mt-2 space-y-2">
                  {searchResults.map((p) => (
                    <li
                      key={p._id}
                      className="p-2 border rounded cursor-pointer hover:bg-[var(--color-overlay)]"
                      onClick={() => handleSelectProduct(p)}
                    >
                      {p.title}
                    </li>
                  ))}
                </ul>
              )}

              {searchResults?.length === 0 && searchName && !searching && (
                <p>No products found with this title</p>
              )}
            </div>
          )}

          {editProduct && (
            <ProductForm
              initialData={editProduct}
              onSubmit={handleSaveProduct}
            />
          )}
        </Modal>
      </main>
    </div>
  );
}
