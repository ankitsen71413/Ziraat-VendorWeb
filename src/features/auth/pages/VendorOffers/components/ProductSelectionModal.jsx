import { useState, useMemo } from "react";
import { CheckSquare, Square } from "lucide-react";
import Modal from "@/components/shared/Modal";
import SearchBar from "@/components/shared/SearchBar";

export default function ProductSelectionModal({
  open,
  onClose,
  products = [],
  selectedIds = [],
  onConfirm,
}) {
  const [search, setSearch] = useState("");
  const [localSelected, setLocalSelected] = useState(selectedIds);

  const filteredProducts = useMemo(() => {
    if (!search) return products;
    return products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [products, search]);

  const toggleProduct = (id) => {
    setLocalSelected((prev) =>
      prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id],
    );
  };

  const handleConfirm = () => {
    onConfirm(localSelected);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Select Products"
      maxWidth="max-w-3xl"
      footer={
        <div className="flex items-center justify-between">
          <span className="text-sm text-[var(--color-muted-text)]">
            {localSelected.length} product
            {localSelected.length !== 1 ? "s" : ""} selected
          </span>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border text-sm font-medium"
              style={{ borderColor: "var(--color-border)" }}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="px-4 py-2 rounded-xl text-sm font-medium text-white"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              Confirm Selection
            </button>
          </div>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Search bar (narrow) + count on the right, same line */}
        <div className="flex items-center justify-between gap-4">
          <SearchBar
            placeholder="Search products..."
            onSearch={setSearch}
            className="justify-start w-56 sm:w-64"
          />
          <span className="text-xs text-[var(--color-muted-text)] whitespace-nowrap">
            {filteredProducts.length} of {products.length} products
          </span>
        </div>

        <div
          className="divide-y"
          style={{ borderColor: "var(--color-border)" }}
        >
          {filteredProducts.map((product) => {
            const isSelected = localSelected.includes(product.id);
            return (
              <button
                type="button"
                key={product.id}
                onClick={() => toggleProduct(product.id)}
                className="w-full flex items-center gap-3 py-3 text-left hover:bg-[var(--color-muted)] px-2 rounded-lg transition"
              >
                {isSelected ? (
                  <CheckSquare
                    size={18}
                    style={{ color: "var(--color-primary)" }}
                  />
                ) : (
                  <Square
                    size={18}
                    style={{ color: "var(--color-muted-text)" }}
                  />
                )}
                <div className="min-w-0">
                  <p
                    className="text-sm font-medium truncate"
                    style={{ color: "var(--color-black)" }}
                  >
                    {product.name}
                  </p>
                  {product.sku && (
                    <p className="text-xs text-[var(--color-muted-text)] truncate">
                      SKU: {product.sku}
                    </p>
                  )}
                </div>
              </button>
            );
          })}

          {filteredProducts.length === 0 && (
            <p className="py-6 text-center text-sm text-[var(--color-muted-text)]">
              No products found
            </p>
          )}
        </div>
      </div>
    </Modal>
  );
}
