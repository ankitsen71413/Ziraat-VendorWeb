import { useEffect, useState } from "react";
import { PackagePlus } from "lucide-react";

export default function ProductForm({ onSubmit, initialData, type }) {
  const [error, setError] = useState("");
  console.log(initialData, "initial data..");

  const [form, setForm] = useState({
    productId: "",
    name: "",
    title: "",
    description: "",
    image: "",
    perks: [],
    extraInfo: "",
    assignedPrice: "",
    discountPrice: "",
    stockQuantity: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        productId: initialData.productId || "",
        title: initialData.title || "",
        description: initialData.description || "",
        image: initialData.image || "",
        perks: initialData.perks || [],
        extraInfo: initialData.extraInfo || "",
        assignedPrice: initialData.assignedPrice || "",
        discountPrice: initialData.discountPrice || "",
        stockQuantity: initialData.stockQuantity || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    // if (!form.productId) return setError("Product missing!");
    if (!form.assignedPrice) return setError("Price is required");
    if (!form.stockQuantity) return setError("Quantity is required");

    if (
      form.discountPrice &&
      Number(form.discountPrice) > Number(form.assignedPrice)
    ) {
      return setError("Discount cannot exceed price");
    }

    setError("");

    const payload = {
      productId: Number(form.productId),
      assignedPrice: Number(form.assignedPrice),
      stockQuantity: Number(form.stockQuantity),
      discountPrice: form.discountPrice ? Number(form.discountPrice) : 0,
      isActive: true,
    };

    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Heading */}
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-[var(--color-primary)]">
          Add Product Details
        </h2>
        <p className="text-xs sm:text-sm text-[var(--color-overlay)]">
          Update price and quantity for this product.
        </p>
      </div>

      {/* PRODUCT PREVIEW */}
      {
        <div className="rounded-2xl border border-[var(--color-gray)] p-4 bg-[">
          <div className="flex flex-col sm:flex-row gap-4">
            {form.image && (
              <img
                src={form.image}
                alt={form.title}
                className="w-full sm:w-24 h-28 object-contain rounded-2xl bg-[var(--color-light-gray)] p-2"
              />
            )}

            <div className="flex-1 space-y-2">
              <p className="text-sm text-[var(--color-overlay)] leading-relaxed line-clamp-2">
                {initialData.name || initialData.productName}
              </p>

              {form.perks.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {form.perks.slice(0, 3).map((perk, i) => (
                    <span
                      key={i}
                      className="text-xs bg-green-100 text-[var(--color-primary)] px-3 py-1 rounded-full"
                    >
                      {perk}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      }

      {/* PRICE */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          name="assignedPrice"
          type="number"
          value={form.assignedPrice}
          onChange={handleChange}
          placeholder="Original Price"
          className="px-4 py-3 rounded-2xl border border-[var(--color-gray)] text-sm outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30"
        />

        <input
          name="discountPrice"
          type="number"
          value={form.discountPrice}
          onChange={handleChange}
          placeholder="Discounted Price"
          className="px-4 py-3 rounded-2xl border border-[var(--color-gray)] text-sm outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30"
        />
      </div>

      {/* QUANTITY */}
      <input
        name="stockQuantity"
        type="number"
        value={form.stockQuantity}
        onChange={handleChange}
        placeholder="Quantity"
        className="w-full px-4 py-3 rounded-2xl border border-[var(--color-gray)] text-sm outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30"
      />

      {/* ERROR */}
      {error && <p className="text-xs text-[var(--color-error)]">{error}</p>}

      {/* SUBMIT */}
      <button
        type="submit"
        className="
          w-full
          flex items-center justify-center gap-2
          bg-[var(--color-primary)]
          text-white
          py-3
          rounded-2xl
          font-semibold
          hover:bg-[var(--color-primary-hover)]
          active:scale-[0.98]
          transition
        "
      >
        <PackagePlus size={18} />
        Add to Profile
      </button>
    </form>
  );
}
