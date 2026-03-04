import { useEffect, useState } from "react";
import { Loader2, CheckSquare, Square } from "lucide-react";
import ProductFormInput from "@/features/vendor/products/form-inputs/ProductFormInput";
import { DateInput } from "../../../vendor/products/components/DateInput";
import { TaxDropdown } from "../../../vendor/products/components/TaxDropDown";
import { DisplayField } from "../../../vendor/products/components/DisplayField";
import { toast } from "react-toastify";

export default function UpdateProductForm({ onSubmit, initialData }) {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    id: "",
    productId: "",
    productName: "",

    batchNo: "",
    manufacturingDate: "",
    expiryDate: "",
    mrp: "",
    salePrice: "",
    taxRate: "",

    netSalePriceZiraat: 0,
    creditHike: "",
    salePriceCreditor: 0,
    availableForCredit: false,

    assignedPrice: "",
    discountPrice: "",
    stockQuantity: "",
    isActive: true,
  });

  const [errors, setErrors] = useState({});

  /* ------------------ Load Initial Data ------------------ */
  useEffect(() => {
    if (initialData) {
      setForm((prev) => ({
        ...prev,
        ...initialData,
        availableForCredit: initialData.availableForCredit ?? false,
        isActive: initialData.isActive ?? true,
      }));
    }
  }, [initialData]);

  /* ------------------ Auto Calculations ------------------ */
  useEffect(() => {
    const sale = Number(form.salePrice) || 0;
    const tax = Number(form.taxRate) || 0;
    const hike = Number(form.creditHike) || 0;

    const netZiraat = sale + (sale * tax) / 100;
    const creditorPrice = netZiraat + (netZiraat * hike) / 100;

    setForm((prev) => ({
      ...prev,
      netSalePriceZiraat: netZiraat.toFixed(2),
      salePriceCreditor: creditorPrice.toFixed(2),
    }));
  }, [form.salePrice, form.taxRate, form.creditHike]);

  /* ------------------ Handlers ------------------ */
  const handleChange = (name, value) =>
    setForm((prev) => ({ ...prev, [name]: value }));

  const handleCheckbox = () =>
    setForm((prev) => ({
      ...prev,
      availableForCredit: !prev.availableForCredit,
      creditHike: "",
    }));

  const handleToggleStatus = () =>
    setForm((prev) => ({ ...prev, isActive: !prev.isActive }));

  /* ------------------ Validation ------------------ */
  const validate = () => {
    const newErrors = {};

    if (!form.batchNo) newErrors.batchNo = "Required Field";
    if (!form.manufacturingDate) newErrors.manufacturingDate = "Required Field";
    if (!form.expiryDate) newErrors.expiryDate = "Required Field";
    if (!form.mrp) newErrors.mrp = "Required Field";
    if (!form.salePrice) newErrors.salePrice = "Required Field";
    if (!form.taxRate) newErrors.taxRate = "Required Field";
    if (!form.assignedPrice) newErrors.assignedPrice = "Required Field";
    if (!form.stockQuantity) newErrors.stockQuantity = "Required Field";

    if (
      form.manufacturingDate &&
      form.expiryDate &&
      new Date(form.expiryDate) <= new Date(form.manufacturingDate)
    ) {
      newErrors.expiryDate = "Expiry must be after manufacturing date";
    }

    if (Number(form.salePrice) > Number(form.mrp)) {
      newErrors.salePrice = "Sale price cannot exceed MRP";
    }

    if (Number(form.discountPrice) > Number(form.assignedPrice)) {
      newErrors.discountPrice = "Discount cannot exceed assigned price";
    }

    if (form.availableForCredit && !form.creditHike) {
      newErrors.creditHike = "Required Field";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* ------------------ Submit ------------------ */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await onSubmit({
        ...form,
        id: Number(form.id),
        productId: Number(form.productId),
        assignedPrice: Number(form.assignedPrice),
        discountPrice: Number(form.discountPrice) || 0,
        stockQuantity: Number(form.stockQuantity),
      });
      toast.success("Product Updated Successfully");
    } finally {
      setLoading(false);
    }
  };

  /* ------------------ UI ------------------ */
  return (
    <div className="h-[75vh] overflow-y-auto p-6 bg-white rounded-xl shadow">
      <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl mx-auto">
        <p className="text-sm font-semibold">{form.productName}</p>

        {/* Batch + Manufacturing */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ProductFormInput
            name="batchNo"
            label="Batch No."
            value={form.batchNo}
            onChange={handleChange}
            error={errors.batchNo}
            required
          />

          <DateInput
            label="Manufacturing Date"
            value={form.manufacturingDate}
            onChange={(val) => handleChange("manufacturingDate", val)}
            error={errors.manufacturingDate}
          />
        </div>

        {/* Expiry + MRP */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <DateInput
            label="Expiry Date"
            value={form.expiryDate}
            onChange={(val) => handleChange("expiryDate", val)}
            error={errors.expiryDate}
          />

          <ProductFormInput
            name="mrp"
            label="M.R.P (as per label)"
            value={form.mrp}
            onChange={handleChange}
            error={errors.mrp}
            required
          />
        </div>

        {/* Sale + Tax */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ProductFormInput
            name="salePrice"
            label="Sale Price"
            value={form.salePrice}
            onChange={handleChange}
            error={errors.salePrice}
            required
          />

          <TaxDropdown
            value={form.taxRate}
            onChange={(val) => handleChange("taxRate", val)}
            error={errors.taxRate}
          />
        </div>

        <DisplayField
          label="Net Sale Price for ZIRAAT"
          value={`₹ ${form.netSalePriceZiraat}`}
        />

        {/* Credit Section */}
        <div className="flex items-center gap-3 pt-2">
          <input
            type="checkbox"
            checked={form.availableForCredit}
            onChange={handleCheckbox}
            className="w-4 h-4"
          />
          <span className="text-sm font-medium">
            Available for Credit Buyers
          </span>
        </div>

        {form.availableForCredit && (
          <>
            <ProductFormInput
              name="creditHike"
              label="Credit Sale Hike (%)"
              type="percentage"
              value={form.creditHike}
              onChange={handleChange}
              error={errors.creditHike}
              required
            />

            <DisplayField
              label="Sale Price for Creditor"
              value={`₹ ${form.salePriceCreditor}`}
            />
          </>
        )}

        {/* Assigned / Discount */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ProductFormInput
            name="assignedPrice"
            label="Assigned Price"
            value={form.assignedPrice}
            onChange={handleChange}
            error={errors.assignedPrice}
            required
          />

          <ProductFormInput
            name="discountPrice"
            label="Discount Price"
            value={form.discountPrice}
            onChange={handleChange}
            error={errors.discountPrice}
          />
        </div>

        <ProductFormInput
          name="stockQuantity"
          label="Stock Quantity"
          value={form.stockQuantity}
          onChange={handleChange}
          error={errors.stockQuantity}
          required
        />

        {/* Status Toggle */}
        <div className="flex items-center gap-2">
          <button type="button" onClick={handleToggleStatus} disabled={loading}>
            {form.isActive ? (
              <CheckSquare size={20} className="text-green-600" />
            ) : (
              <Square size={20} className="text-gray-400" />
            )}
          </button>

          <span className="text-sm font-medium">
            Status:
            <span
              className={`ml-1 font-semibold ${
                form.isActive ? "text-green-600" : "text-red-600"
              }`}
            >
              {form.isActive ? "Active" : "Inactive"}
            </span>
          </span>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[var(--color-primary)] text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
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
    </div>
  );
}
