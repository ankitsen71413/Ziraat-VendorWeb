// import { useEffect, useState } from "react";
// import { CheckSquare, Loader2, Square } from "lucide-react";
// import { toast } from "react-toastify";
// import { TextField } from "@mui/material";
// import ProductFormInput from "@/features/vendor/products/form-inputs/ProductFormInput";

// export default function AddProductForm({ onSubmit, initialData }) {
//   const [loading, setLoading] = useState(false);
//   const [showPriceModal, setShowPriceModal] = useState(false);
//   const [showQtyModal, setShowQtyModal] = useState(false);
//   const [showDiscountModal, setShowDiscountModal] = useState(false);

//   const roundedInputSx = {
//     "& .MuiOutlinedInput-root": {
//       borderRadius: "10px",
//       backgroundColor: "var(--color-white)",

//       "& fieldset": {
//         borderColor: "var(--color-gray)",
//       },

//       "&:hover fieldset": {
//         borderColor: "var(--color-black)",
//       },

//       "&.Mui-focused fieldset": {
//         borderColor: "var(--color-black)",
//         borderWidth: "1px",
//       },
//     },

//     "& .MuiInputLabel-root": {
//       color: "var(--color-black)",
//       opacity: 0.6,

//       "&.Mui-focused": {
//         color: "var(--color-black)",
//         opacity: 1,
//       },
//     },
//   };

//   const [form, setForm] = useState({
//     productId: "",
//     name: "",
//     hasOptions: false,
//     isVisibleIndividually: true,
//     isPublished: true,
//     isFeatured: false,
//     isCallForPricing: false,
//     isAllowToOrder: true,
//     stockQuantity: "",
//     assignedPrice: "",
//     discountPrice: "",
//     isActive: true,
//   });

//   useEffect(() => {
//     if (initialData) {
//       setForm({
//         productId: initialData.id || "",
//         name: initialData.name || "",
//         hasOptions: initialData.hasOptions || false,
//         isVisibleIndividually: initialData.isVisibleIndividually || true,
//         isPublished: initialData.isPublished || true,
//         isFeatured: initialData.isFeatured || false,
//         isCallForPricing: initialData.isCallForPricing || false,
//         isAllowToOrder: initialData.isAllowToOrder || true,
//         stockQuantity: "",
//         assignedPrice: "",
//         discountPrice: "",
//         isActive: true,
//       });
//     }
//   }, [initialData]);

//   const handleChange = (name, value) => {
//     setForm((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleToggle = () => setForm({ ...form, isActive: !form.isActive });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (loading) return;
//     if (!form.assignedPrice || !form.stockQuantity || !form.discountPrice) {
//       toast.error("Please fill all fields");
//       return;
//     }

//     if (Number(form.discountPrice) > Number(form.assignedPrice)) {
//       toast.error("Discount can’t exceed price");
//       return;
//     }

//     setLoading(true);

//     try {
//       await onSubmit({
//         productId: Number(form.productId),
//         assignedPrice: Number(form.assignedPrice),
//         discountPrice: form.discountPrice ? Number(form.discountPrice) : 0,
//         stockQuantity: Number(form.stockQuantity),
//         isActive: form.isActive,
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         {/* <h2 className="text-lg  text-[var(--color-black)]">Assign Product</h2> */}
//         <p className="text-sm text-[var(--color-black)]">
//           <span className="opacity-60">Product Name:</span>{" "}
//           <span className="font-medium">{form.name}</span>
//         </p>
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//           <ProductFormInput
//             name="assignedPrice"
//             label="Original Price"
//             type="price"
//             value={form.assignedPrice}
//             onChange={handleChange}
//             required
//           />

//           <ProductFormInput
//             name="discountPrice"
//             label="Discount Price"
//             type="discountPrice"
//             value={form.discountPrice}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <ProductFormInput
//           name="stockQuantity"
//           label="Stock Quantity"
//           type="quantity"
//           value={form.stockQuantity}
//           onChange={handleChange}
//           required
//         />

//         <div className="space-y-1">
//           {/* Title + Checkbox */}
//           <div className="flex items-center gap-2">
//             <button
//               type="button"
//               onClick={handleToggle}
//               disabled={loading}
//               className="disabled:opacity-50"
//               aria-label="Toggle product status"
//             >
//               {form.isActive ? (
//                 <CheckSquare size={20} className="text-green-600" />
//               ) : (
//                 <Square size={20} className="text-gray-400" />
//               )}
//             </button>

//             <span className="text-sm font-medium text-[var(--color-black)]">
//               Product Status{" "}
//               <span
//                 className={`font-semibold ${
//                   form.isActive ? "text-green-600" : "text-red-600"
//                 }`}
//               >
//                 ({form.isActive ? "Active" : "Inactive"})
//               </span>
//             </span>
//           </div>

//           {/* Description */}
//           <p className="text-xs text-[var(--color-overlay)] pl-7">
//             {form.isActive
//               ? "This product is visible and can be ordered."
//               : "This product is hidden and cannot be ordered."}
//           </p>
//         </div>

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-[var(--color-primary)] text-[var(--color-white)] py-2 rounded-lg font-semibold
//                      transition flex items-center justify-center gap-2 disabled:opacity-60"
//         >
//           {loading ? (
//             <>
//               <Loader2 className="animate-spin" size={18} />
//               Assigning...
//             </>
//           ) : (
//             "Assign Product"
//           )}
//         </button>
//       </form>

//       {/* Price Modal */}
//       {showPriceModal && (
//         <Modal
//           title="Price Required"
//           message="Please enter product price before assigning."
//           onClose={() => setShowPriceModal(false)}
//         />
//       )}

//       {/* Quantity Modal */}
//       {showQtyModal && (
//         <Modal
//           title="Quantity Required"
//           message="Please enter stock quantity before assigning this product."
//           onClose={() => setShowQtyModal(false)}
//         />
//       )}

//       {/* Discount Modal */}
//       {showDiscountModal && (
//         <Modal
//           title="Invalid Discount"
//           message="Discount price cannot be greater than original price."
//           onClose={() => setShowDiscountModal(false)}
//         />
//       )}
//     </>
//   );
// }

// /* Reusable Modal */
// function Modal({ title, message, onClose }) {
//   return (
//     <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
//       <div className="bg-[var(--color-white)] rounded-xl p-6 w-[90%] max-w-sm shadow-lg">
//         <h3 className="text-lg font-semibold text-[var(--color-black)]">
//           {title}
//         </h3>

//         <p className="text-sm text-[var(--color-black)] mt-2">{message}</p>

//         <div className="flex justify-end mt-6">
//           <button
//             onClick={onClose}
//             className="px-4 py-2 bg-[var(--color-primary)] text-[var(--color-white)] rounded-lg"
//           >
//             OK
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }
import ProductFormInput from "@/features/vendor/products/form-inputs/ProductFormInput";
import { useState, useEffect } from "react";
import { DateInput } from "../../../vendor/products/components/DateInput";
import { TaxDropdown } from "../../../vendor/products/components/TaxDropDown";
import { DisplayField } from "../../../vendor/products/components/DisplayField";

export default function AddProductForm({ onSubmit, initialData }) {
  const [form, setForm] = useState({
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
  });

  const [errors, setErrors] = useState({});

  const handleChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = () => {
    setForm((prev) => ({
      ...prev,
      availableForCredit: !prev.availableForCredit,
      creditHike: "",
    }));
  };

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

  const validate = () => {
    const newErrors = {};

    if (!form.batchNo) newErrors.batchNo = "Required Field";
    if (!form.manufacturingDate) newErrors.manufacturingDate = "Required Field";
    if (!form.expiryDate) newErrors.expiryDate = "Required Field";
    if (!form.mrp) newErrors.mrp = "Required Field";
    if (!form.salePrice) newErrors.salePrice = "Required Field";
    if (!form.taxRate) newErrors.taxRate = "Required Field";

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

    if (form.availableForCredit && !form.creditHike) {
      newErrors.creditHike = "Required Field";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  return (
    <div className="h-[75vh] overflow-y-auto p-6 bg-white rounded-xl shadow">
      <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl mx-auto">
        <p className="text-sm font-semibold">{initialData.name}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ProductFormInput
            name="batchNo"
            label="Batch No."
            value={form.batchNo}
            onChange={handleChange}
            error={errors.batchNo}
            type="batchNo"
            required
          />

          <DateInput
            label="Manufacturing Date"
            value={form.manufacturingDate}
            onChange={(val) => handleChange("manufacturingDate", val)}
            error={errors.manufacturingDate}
          />
        </div>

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
            type="price"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ProductFormInput
            name="salePrice"
            label="Sale Price"
            value={form.salePrice}
            onChange={handleChange}
            error={errors.salePrice}
            type="price"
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

        <button
          type="submit"
          className="w-full bg-[var(--color-primary)] text-white py-3 rounded-lg font-semibold"
        >
          Save Product
        </button>
      </form>
    </div>
  );
}

/* Reusable Date Input */

/* Tax Dropdown */

/* Clean Display Field (for disabled values) */
