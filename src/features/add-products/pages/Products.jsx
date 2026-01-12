import { useState } from "react";
import EmptyState from "../components/EmptyState";
import ProductTable from "../components/ProductTable";
import ProductsFormModal from "../components/ProductsFormModal";
import ProductForm from "../components/ProductForm";
import ContentWrapper from "@/components/shared/ContentWrapper";

export default function Products() {
  const [items, setItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

 
  const productIds = items
    .filter((_, i) => i !== editingIndex)
    .map((p) => p.productId);

  return (
    <ContentWrapper>
      <div className="min-h-screen lg:mt-32">
        <div className="max-w-7xl mx-auto">
          {items.length === 0 ? (
            <EmptyState onAdd={() => setShowModal(true)} />
          ) : (
            <ProductTable
              items={items}
              onEdit={(i) => {
                setEditingIndex(i);
                setShowModal(true);
              }}
              onDelete={(i) =>
                setItems(items.filter((_, x) => x !== i))
              }
              onAdd={() => {
                setEditingIndex(null);
                setShowModal(true);
              }}
            />
          )}
        </div>

        {showModal && (
          <ProductsFormModal onClose={() => setShowModal(false)}>
            <ProductForm
              initialData={
                editingIndex !== null
                  ? items[editingIndex]
                  : null
              }
              existingProductIds={productIds}
              onSubmit={(data) => {
                setItems((prev) => {
                  if (editingIndex !== null) {
                    const updated = [...prev];
                    updated[editingIndex] = data;
                    return updated;
                  }
                  return [...prev, data];
                });

                setShowModal(false);   
                setEditingIndex(null); 
              }}
            />
          </ProductsFormModal>
        )}
      </div>
    </ContentWrapper>
  );
}
