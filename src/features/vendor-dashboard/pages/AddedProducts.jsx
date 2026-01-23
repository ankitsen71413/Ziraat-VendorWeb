import { useState } from "react";
import TopHeader from "../components/DashboardHeader";
import ContentWrapper from "@/components/shared/ContentWrapper";
import Modal from "@/components/shared/Modal";
import ProductForm from "@/features/add-products/components/ProductForm";
import Spinner from "@/components/ui/Spinner";
import { useAllProducts } from "../products/hooks/useAllProducts";
import { Plus } from "lucide-react";

export default function AddedProducts() {
  const [openModal, setOpenModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const { products, isLoading, isFetching, isError, saveProduct } =
    useAllProducts();

  const handleOpenModal = () => {
    setOpenModal(true);
    setSearchTerm("");
    setSelectedProduct(null);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSearchTerm("");
    setSelectedProduct(null);
  };

  const handleSelectProduct = (product) => {
    setSelectedProduct({
      productId: product.id,
      title: product.name,
      price: "",
      discountPrice: "",
      quantity: "",
    });
  };

  const filteredProducts =
    searchTerm.length > 0
      ? products.filter((p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()),
        )
      : [];

  if (isLoading) return <Spinner />;
  if (isError) return <div className="p-6">Failed to load products</div>;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <TopHeader />

      <ContentWrapper>
        <main className="relative py-6">
          {/* Floating + button at top-right */}
          <div className="flex justify-end">
            <button
              onClick={handleOpenModal}
              className="fixed bottom-28 right-6 flex items-center justify-center w-14 h-14 bg-[var(--color-primary)] text-white rounded-full shadow-lg hover:bg-[var(--color-primary-dark)] transition"
              title="Add Product"
            >
              <Plus size={28} />
            </button>
          </div>

          {/* Modal */}
          <Modal
            open={openModal}
            onClose={handleCloseModal}
            title="Add Product"
          >
            {/* Search view */}
            {!selectedProduct && (
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Search product..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full border p-2 rounded-lg"
                />

                {isFetching && <p>Searching...</p>}

                {filteredProducts.length === 0 && searchTerm && !isFetching && (
                  <p className="text-gray-500">No products found</p>
                )}

                {filteredProducts.length > 0 && (
                  <ul className="max-h-60 overflow-y-auto mt-2 space-y-2 border rounded">
                    {filteredProducts.map((p) => (
                      <li
                        key={p.id}
                        className="p-2 cursor-pointer hover:bg-gray-100"
                        onClick={() => handleSelectProduct(p)}
                      >
                        {p.name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* Product Form view */}
            {selectedProduct && (
              <ProductForm
                initialData={selectedProduct}
                onSubmit={(formData) => {
                  saveProduct(formData);
                  handleCloseModal();
                }}
              />
            )}
          </Modal>
        </main>
      </ContentWrapper>
    </div>
  );
}
