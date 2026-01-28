import { useEffect, useState } from "react";
import { PackagePlus } from "lucide-react";

export default function AddProductForm({ onSubmit, initialData }) {
  const [error, setError] = useState("");
  console.log(initialData, "000");

  const [form, setForm] = useState({
    productId: "",
    name: "",
    hasOptions: false,
    isVisibleIndividually: true,
    isPublished: true,
    isFeatured: false,
    isCallForPricing: false,
    isAllowToOrder: true,
    stockQuantity: "",
    assignedPrice: "",
    discountPrice: "",
    isActive: true,
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        productId: initialData.id || "",
        name: initialData.name || "",
        hasOptions: initialData.hasOptions || false,
        isVisibleIndividually: initialData.isVisibleIndividually || true,
        isPublished: initialData.isPublished || true,
        isFeatured: initialData.isFeatured || false,
        isCallForPricing: initialData.isCallForPricing || false,
        isAllowToOrder: initialData.isAllowToOrder || true,
        stockQuantity: "",
        assignedPrice: "",
        discountPrice: "",
        isActive: true,
      });
    }
  }, [initialData]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleToggle = (e) => setForm({ ...form, isActive: e.target.checked });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.productId) return setError("Product missing!");
    if (!form.assignedPrice) return setError("Price is required");
    if (!form.stockQuantity) return setError("Quantity is required");
    if (
      form.discountPrice &&
      Number(form.discountPrice) > Number(form.assignedPrice)
    )
      return setError("Discount cannot exceed price");

    setError("");
    onSubmit({
      productId: Number(form.productId),
      assignedPrice: Number(form.assignedPrice),
      discountPrice: form.discountPrice ? Number(form.discountPrice) : 0,
      stockQuantity: Number(form.stockQuantity),
      isActive: form.isActive,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-lg font-bold text-gray-700">Assign Product</h2>

      <p className="text-sm text-gray-500">{form.name}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          name="assignedPrice"
          type="number"
          value={form.assignedPrice}
          onChange={handleChange}
          placeholder="Original Price"
          className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-200 outline-none"
        />
        <input
          name="discountPrice"
          type="number"
          value={form.discountPrice}
          onChange={handleChange}
          placeholder="Discount Price"
          className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-200 outline-none"
        />
      </div>

      <input
        name="stockQuantity"
        type="number"
        value={form.stockQuantity}
        onChange={handleChange}
        placeholder="Stock Quantity"
        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-200 outline-none"
      />

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={form.isActive}
          onChange={handleToggle}
          className="w-5 h-5 accent-blue-500"
        />
        <span>Active</span>
      </label>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
      >
        <PackagePlus size={18} /> Assign Product
      </button>
    </form>
  );
}
