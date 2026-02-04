
import { useEffect, useState } from "react";
import { PackagePlus, Loader2 } from "lucide-react";

export default function UpdateProductForm({ onSubmit, initialData }) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleToggle = () =>
    setForm({ ...form, isActive: !form.isActive });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.assignedPrice) return setError("Price is required");
    if (!form.stockQuantity) return setError("Quantity is required");
    if (
      form.discountPrice &&
      Number(form.discountPrice) > Number(form.assignedPrice)
    )
      return setError("Discount cannot exceed price");

    setError("");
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
    <form onSubmit={handleSubmit} className="space-y-4">

      <p className="text-sm text-[var(--color-black)]">{form.productName}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          name="assignedPrice"
          type="number"
          value={form.assignedPrice}
          onChange={handleChange}
          placeholder="Original Price"
          disabled={loading}
          className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] outline-none disabled:opacity-50"
        />

        <input
          name="discountPrice"
          type="number"
          value={form.discountPrice}
          onChange={handleChange}
          placeholder="Discount Price"
          disabled={loading}
          className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] outline-none disabled:opacity-50"
        />
      </div>

      <input
        name="stockQuantity"
        type="number"
        value={form.stockQuantity}
        onChange={handleChange}
        placeholder="Stock Quantity"
        disabled={loading}
        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] outline-none disabled:opacity-50"
      />

      {/* Toggle */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-[var(--color-black)]">
          Product Status
        </span>

        <button
          type="button"
          onClick={handleToggle}
          disabled={loading}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition
          ${form.isActive ? "bg-[var(--color-primary)]" : "bg-[var(--color-gray)]"}
          disabled:opacity-50`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-[var(--color-white)] transition
            ${form.isActive ? "translate-x-6" : "translate-x-1"}`}
          />
        </button>
      </div>

      <p className="text-xs text-[var(--color-black)]">
        Status:{" "}
        <span className={form.isActive ? "text-[var(--color-primary)]" : "text-[var(--color-error)]"}>
          {form.isActive ? "Active" : "Inactive"}
        </span>
      </p>

      {error && <p className="text-[var(--color-error)] text-sm">{error}</p>}

      {/* Submit Button with Loader */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[var(--color-primary)] text-[var(--color-white)] py-2 rounded-lg font-semibold
                   transition flex items-center justify-center gap-2 disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" size={18} />
            Updating...
          </>
        ) : (
          <>
          Update Product
          </>
        )}
      </button>

    </form>
  );
}
