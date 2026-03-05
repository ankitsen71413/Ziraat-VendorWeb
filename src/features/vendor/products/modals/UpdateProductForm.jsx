import { useEffect, useState } from "react";
import { Loader2, CheckSquare, Square } from "lucide-react";
import ProductFormInput from "@/features/vendor/products/form-inputs/ProductFormInput";
import { toast } from "react-toastify";

export default function UpdateProductForm({ onSubmit, initialData }) {
  const [loading, setLoading] = useState(false);
  const [showPriceModal, setShowPriceModal] = useState(false);
  const [showQtyModal, setShowQtyModal] = useState(false);
  const [showDiscountModal, setShowDiscountModal] = useState(false);

  const [form, setForm] = useState({
    id: "",
    productId: "",
    productName: "",
    assignedPrice: "",
    discountPrice: "",
    stockQuantity: "",
    isActive: true,
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        id: initialData.id || "",
        productId: initialData.productId || "",
        productName: initialData.productName || "",
        assignedPrice: initialData.assignedPrice || "",
        discountPrice: initialData.discountPrice || "",
        stockQuantity: initialData.stockQuantity || "",
        isActive: initialData.isActive ?? true,
      });
    }
  }, [initialData]);

  const handleChange = (name, value) =>
    setForm((prev) => ({ ...prev, [name]: value }));

  const handleToggle = () =>
    setForm((prev) => ({ ...prev, isActive: !prev.isActive }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.assignedPrice || !form.stockQuantity || !form.discountPrice) {
      toast.error("Please fill all fields");
      return;
    }

    if (Number(form.discountPrice) > Number(form.assignedPrice)) {
      toast.error("Discount can’t exceed price");
      return;
    }

    setLoading(true);
    try {
      await onSubmit({
        id: Number(form.id),
        productId: Number(form.productId),
        assignedPrice: Number(form.assignedPrice),
        discountPrice: form.discountPrice ? Number(form.discountPrice) : 0,
        stockQuantity: Number(form.stockQuantity),
        isActive: form.isActive,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Product Name */}
        <p className="text-sm text-[var(--color-black)] font-medium">
          {form.productName}
        </p>

        {/* Price / Discount */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ProductFormInput
            name="assignedPrice"
            label="Original Price"
            type="price"
            value={form.assignedPrice}
            onChange={handleChange}
            required
          />

          <ProductFormInput
            name="discountPrice"
            label="Discount Price"
            type="discountPrice"
            value={form.discountPrice}
            onChange={handleChange}
            required
          />
        </div>

        {/* Stock Quantity */}
        <ProductFormInput
          name="stockQuantity"
          label="Stock Quantity"
          type="quantity"
          value={form.stockQuantity}
          onChange={handleChange}
          required
        />

        {/* Product Status with Checkbox */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggle}
              disabled={loading}
              className="disabled:opacity-50"
              aria-label="Toggle product status"
            >
              {form.isActive ? (
                <CheckSquare size={20} className="text-green-600" />
              ) : (
                <Square size={20} className="text-gray-400" />
              )}
            </button>

            <span className="text-sm font-medium text-[var(--color-black)]">
              Product Status{" "}
              <span
                className={`font-semibold ${
                  form.isActive ? "text-green-600" : "text-red-600"
                }`}
              >
                ({form.isActive ? "Active" : "Inactive"})
              </span>
            </span>
          </div>

          <p className="text-xs text-[var(--color-overlay)] pl-7">
            {form.isActive
              ? "This product is visible and can be ordered."
              : "This product is hidden and cannot be ordered."}
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[var(--color-primary)] text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2 disabled:opacity-60 transition"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={18} />
              Updating...
            </>
          ) : (
            "Update Product"
          )}
        </button>
      </form>

      {/* Modals */}
      {showPriceModal && (
        <Modal
          title="Price Required"
          message="Please enter product price before updating."
          onClose={() => setShowPriceModal(false)}
        />
      )}
      {showQtyModal && (
        <Modal
          title="Quantity Required"
          message="Please enter stock quantity before updating."
          onClose={() => setShowQtyModal(false)}
        />
      )}
      {showDiscountModal && (
        <Modal
          title="Invalid Discount"
          message="Discount price cannot be greater than original price."
          onClose={() => setShowDiscountModal(false)}
        />
      )}
    </>
  );
}

/* Reusable Modal */
function Modal({ title, message, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-[var(--color-white)] rounded-xl p-6 w-[90%] max-w-sm shadow-lg">
        <h3 className="text-lg font-semibold text-[var(--color-black)]">
          {title}
        </h3>
        <p className="text-sm text-[var(--color-black)] mt-2">{message}</p>
        <div className="flex justify-end mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
