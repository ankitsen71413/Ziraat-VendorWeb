import { useEffect, useState } from "react";
import { PackagePlus } from "lucide-react";

export default function ProductForm({ onSubmit, initialData }) {
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    productId: "",
    title: "",
    description: "",
    image: "",
    perks: [],
    extraInfo: "",
    price: "",
    discountPrice: "",
    quantity: "",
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
        price: initialData.price || "",
        discountPrice: initialData.discountPrice || "",
        quantity: initialData.quantity || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.productId) return setError("Product missing!");
    if (!form.price) return setError("Price is required");
    if (!form.quantity) return setError("Quantity is required");

    if (form.discountPrice && Number(form.discountPrice) > Number(form.price)) {
      return setError("Discount cannot exceed price");
    }

    setError("");
    onSubmit(form);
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
      {form.productId && (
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
              <p className="text-base font-semibold text-[var(--color-black)]">
                {form.title}
              </p>

              <p className="text-sm text-[var(--color-overlay)] leading-relaxed line-clamp-2">
                {form.description}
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
      )}

      {/* PRICE */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          name="price"
          type="number"
          value={form.price}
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
        name="quantity"
        type="number"
        value={form.quantity}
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
