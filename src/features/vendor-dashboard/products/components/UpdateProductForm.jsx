import { useEffect, useState } from "react";
import { PackagePlus } from "lucide-react";

export default function UpdateProductForm({ onSubmit, initialData }) {
  console.log(initialData, "ininininin");

  const [error, setError] = useState("");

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
  const handleToggle = (e) => setForm({ ...form, isActive: e.target.checked });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.assignedPrice) return setError("Price is required");
    if (!form.stockQuantity) return setError("Quantity is required");
    if (
      form.discountPrice &&
      Number(form.discountPrice) > Number(form.assignedPrice)
    )
      return setError("Discount cannot exceed price");

    setError("");
    onSubmit({
      id: Number(form.id),
      productId: Number(form.productId),
      assignedPrice: Number(form.assignedPrice),
      discountPrice: form.discountPrice ? Number(form.discountPrice) : 0,
      stockQuantity: Number(form.stockQuantity),
      isActive: form.isActive,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-lg font-bold text-gray-700">Update Product</h2>

      <p className="text-sm text-gray-500">{form.productName}</p>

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
        className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition flex items-center justify-center gap-2"
      >
        <PackagePlus size={18} /> Update Product
      </button>
    </form>
  );
}
