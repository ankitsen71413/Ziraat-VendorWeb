// import { FormProvider, useWatch } from "react-hook-form";
// import { useEffect, useMemo } from "react";
// import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";
// import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
// import FormDateInput from "@/components/shared/custom-inputs/FormDateInput";
// import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
// import { productSchema } from "../schema/product-form.schema";
// import FormActions from "@/features/supplier-registration/vendorProfileCompletion/components/FormActions";
// import { CheckSquare, Square } from "lucide-react";
// import { BreakdownRow } from "../components/BreakdownRow";

// export default function ProductForm({
//   initialData,
//   onSubmit,
//   mode = "add",
//   onClose,
// }) {
//   const methods = useZodForm(productSchema);
//   const {
//     handleSubmit,
//     control,
//     reset,
//     setValue,
//     getValues,
//     formState: { errors, isSubmitting },
//   } = methods;
//   console.log(errors, "errors.");
//   console.log(initialData, "initial dta...");

//   useEffect(() => {
//     if (initialData) {
//       Object.entries(initialData).forEach(([key, value]) => {
//         if (value !== null && value !== undefined) {
//           if (key === "manufacturingDate" || key === "expiryDate") {
//             const formattedDate = value
//               ? new Date(value).toISOString().split("T")[0]
//               : "";
//             setValue(key, formattedDate);
//             return;
//           }

//           if (key === "id" || key === "uuid" || key === "productId") {
//             setValue(
//               "productId",
//               initialData.uuid ??
//                 initialData.id ??
//                 initialData.productId ??
//                 value,
//             );
//             setValue("id", initialData.id);
//             return;
//           }

//           setValue(key, value);
//         }
//       });
//     }
//   }, [initialData, setValue]);

//   const handleFormSubmit = (formData) => {
//     const id = getValues("id");
//     const payload = {
//       ...formData,
//       originalPrice: formData.maximumRetailPrice,
//       discountPrice: formData.assignedPrice,
//       id: id || initialData?.id,
//     };
//     onSubmit(payload);
//   };

//   const salePrice = useWatch({ control, name: "assignedPrice" });
//   const taxRate = useWatch({ control, name: "taxRate" });
//   const discountPrice = useWatch({ control, name: "discountPrice" });
//   const creditHike = useWatch({ control, name: "creditSaleHikePercentage" });
//   const availableForCredit = useWatch({
//     control,
//     name: "isAvailableForCreditBuyers",
//   });
//   const isActive = useWatch({ control, name: "isActive" });

//   const sale = Number(salePrice) || 0;
//   const tax = Number(taxRate) || 0;

//   const taxAmount = useMemo(() => (sale * tax) / 100, [sale, tax]);

//   const netSalePrice = useMemo(() => sale + taxAmount, [sale, taxAmount]);

//   const discountAmt = useMemo(() => {
//     const d = Number(discountPrice) || 0;
//     return Math.min(d, netSalePrice);
//   }, [discountPrice, netSalePrice]);

//   const priceAfterDiscount = useMemo(
//     () => netSalePrice - discountAmt,
//     [netSalePrice, discountAmt],
//   );

//   const creditHikeAmt = useMemo(() => {
//     const hike = Number(creditHike) || 0;
//     return availableForCredit ? (priceAfterDiscount * hike) / 100 : 0;
//   }, [priceAfterDiscount, creditHike, availableForCredit]);

//   const creditorPrice = useMemo(
//     () => priceAfterDiscount + creditHikeAmt,
//     [priceAfterDiscount, creditHikeAmt],
//   );

//   const showCreditFinal = availableForCredit && creditHikeAmt > 0;

//   return (
//     <div className="h-[75vh] overflow-y-auto py-6 bg-[var(--color-white)] rounded-xl pr-2">
//       <div className="space-y-5">
//         {initialData.name}
//         <FormProvider {...methods}>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <FormPhoneInput
//               name="batchNumber"
//               label="Batch No."
//               type="batchno"
//               required
//               errors={errors.batchNumber}
//             />
//             <FormDateInput
//               control={control}
//               name="manufacturingDate"
//               label="Manufacturing Date"
//               error={errors.manufacturingDate}
//             />
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <FormPhoneInput
//               name="maximumRetailPrice"
//               label="M.R.P"
//               type="price"
//               required
//               errors={errors.maximumRetailPrice}
//             />
//             <FormPhoneInput
//               name="assignedPrice"
//               label="Sale Price (₹)"
//               type="price"
//               required
//               errors={errors.assignedPrice}
//             />
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <SingleSelectInput
//               name="taxRate"
//               label="Tax Rate"
//               options={[
//                 { label: "0%", value: 0 },
//                 { label: "5%", value: 5 },
//                 { label: "12%", value: 12 },
//                 { label: "18%", value: 18 },
//                 { label: "28%", value: 28 },
//               ]}
//               error={errors.taxRate}
//             />
//             {/* <FormPhoneInput
//               name="discountPrice"
//               label="Discount Price (₹)"
//               type="price"
//               required
//               errors={errors.discountPrice}
//             /> */}
//             <FormPhoneInput
//               name="stockQuantity"
//               label="Stock Quantity"
//               type="number"
//               errors={errors.stockQuantity}
//             />
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <SingleSelectInput
//               name="isAvailableForCreditBuyers"
//               label="Available for Credit Buyers"
//               options={[
//                 { value: true, label: "Yes" },
//                 { value: false, label: "No" },
//               ]}
//               error={errors.isAvailableForCreditBuyers}
//             />
//             {availableForCredit && (
//               <FormPhoneInput
//                 name="creditSaleHikePercentage"
//                 label="Credit Sale Hike (%)"
//                 type="percentage"
//                 required
//                 errors={errors.creditSaleHikePercentage?.message}
//               />
//             )}
//           </div>

//           {/* Row 5 — Credit Toggle & Credit Hike */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4"></div>

//           {/* Row 3 — Sale Price & Discount Price */}

//           {/* Row 4 — Tax Rate & Stock Quantity */}

//           {/* ── Price Breakdown Panel ── */}
//           <div
//             className="rounded-xl border p-4 space-y-0"
//             style={{
//               borderColor: "var(--color-border)",
//               backgroundColor: "var(--color-muted)",
//             }}
//           >
//             {/* Header */}
//             <p
//               className="text-[10px] font-semibold uppercase tracking-widest pb-3"
//               style={{ color: "var(--color-muted-text)" }}
//             >
//               Price Breakdown
//             </p>

//             {/* Sale Price */}
//             <BreakdownRow label="Sale Price" value={`₹ ${sale.toFixed(2)}`} />

//             {/* Tax */}
//             <BreakdownRow
//               label={`Tax (${tax}%)`}
//               value={`+ ₹ ${taxAmount.toFixed(2)}`}
//               muted
//             />

//             {/* Net Sale Price */}
//             <BreakdownRow
//               label={
//                 <span>
//                   Net Sale Price{" "}
//                   <span
//                     className="text-[11px]"
//                     style={{ color: "var(--color-muted-text)" }}
//                   >
//                     (incl. tax)
//                   </span>
//                 </span>
//               }
//               value={`₹ ${netSalePrice.toFixed(2)}`}
//               separator
//               bold
//             />

//             {/* Discount */}
//             {/* {discountAmt > 0 && (
//               <>
//                 <BreakdownRow
//                   label={`Discount (${discountPct}%)`}
//                   value={`− ₹ ${discountAmt.toFixed(2)}`}
//                   accent="secondary"
//                 />
//                 <BreakdownRow
//                   label="Price after Discount"
//                   value={`₹ ${priceAfterDiscount.toFixed(2)}`}
//                   separator
//                   bold
//                 />
//               </>
//             )} */}

//             {/* Credit Hike */}
//             {showCreditFinal && (
//               <BreakdownRow
//                 label={`Credit Hike (${Number(creditHike) || 0}%)`}
//                 value={`+ ₹ ${creditHikeAmt.toFixed(2)}`}
//                 accent="primary"
//               />
//             )}

//             {/* Final row */}
//             <div
//               className="flex justify-between items-center pt-3 mt-1 border-t-2"
//               style={{ borderColor: "var(--color-border)" }}
//             >
//               <span
//                 className="text-sm font-bold"
//                 style={{ color: "var(--color-black)" }}
//               >
//                 {showCreditFinal ? "Creditor Price" : "Final Price"}
//               </span>
//               <span
//                 className="text-base font-bold"
//                 style={{ color: "var(--color-primary)" }}
//               >
//                 ₹{" "}
//                 {showCreditFinal
//                   ? creditorPrice.toFixed(2)
//                   : priceAfterDiscount.toFixed(2)}
//               </span>
//             </div>
//           </div>

//           {/* ── Product Status Toggle ── */}
//           <div className="flex items-center gap-2">
//             <button
//               type="button"
//               onClick={() => setValue("isActive", !isActive)}
//               className="disabled:opacity-50 transition-opacity"
//               aria-label="Toggle product status"
//             >
//               {isActive ? (
//                 <CheckSquare
//                   size={20}
//                   style={{ color: "var(--color-primary)" }}
//                 />
//               ) : (
//                 <Square
//                   size={20}
//                   style={{ color: "var(--color-muted-text)" }}
//                 />
//               )}
//             </button>
//             <span
//               className="text-sm font-medium"
//               style={{ color: "var(--color-black)" }}
//             >
//               Product Status{" "}
//               <span
//                 className="font-semibold"
//                 style={{
//                   color: isActive
//                     ? "var(--color-primary)"
//                     : "var(--color-error)",
//                 }}
//               >
//                 ({isActive ? "Active" : "Inactive"})
//               </span>
//             </span>
//           </div>

//           <FormActions
//             cancelLabel="Cancel"
//             submitLabel={mode === "edit" ? "Update Product" : "Save Product"}
//             onCancel={onClose}
//             disabled={isSubmitting}
//             loading={isSubmitting}
//             onSubmit={handleSubmit(handleFormSubmit)}
//           />
//         </FormProvider>
//       </div>
//     </div>
//   );
// }

// /* ── Reusable breakdown row ── */
import { FormProvider, useWatch } from "react-hook-form";
import { useEffect, useMemo } from "react";
import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import FormDateInput from "@/components/shared/custom-inputs/FormDateInput";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import { productSchema } from "../schema/product-form.schema";
import FormActions from "@/features/supplier-registration/vendorProfileCompletion/components/FormActions";
import { CheckSquare, Square } from "lucide-react";
import { BreakdownRow } from "../components/BreakdownRow";

export default function ProductForm({
  initialData,
  onSubmit,
  mode = "add",
  onClose,
}) {
  const methods = useZodForm(productSchema);
  const {
    handleSubmit,
    control,
    reset,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = methods;
  console.log(errors, "errors.");
  console.log(initialData, "initial dta...");

  useEffect(() => {
    if (initialData) {
      Object.entries(initialData).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          if (key === "manufacturingDate" || key === "expiryDate") {
            const formattedDate = value
              ? new Date(value).toISOString().split("T")[0]
              : "";
            setValue(key, formattedDate);
            return;
          }

          if (key === "id" || key === "uuid" || key === "productId") {
            setValue(
              "productId",
              initialData.uuid ??
                initialData.id ??
                initialData.productId ??
                value,
            );
            setValue("id", initialData.id);
            return;
          }

          setValue(key, value);
        }
      });
    }
  }, [initialData, setValue]);

  const salePrice = useWatch({ control, name: "assignedPrice" });
  const taxRate = useWatch({ control, name: "taxRate" });
  const discountPrice = useWatch({ control, name: "discountPrice" });
  const creditHike = useWatch({ control, name: "creditSaleHikePercentage" });
  const availableForCredit = useWatch({
    control,
    name: "isAvailableForCreditBuyers",
  });
  const isActive = useWatch({ control, name: "isActive" });

  const sale = Number(salePrice) || 0;
  const tax = Number(taxRate) || 0;

  const taxAmount = useMemo(() => (sale * tax) / 100, [sale, tax]);

  const netSalePrice = useMemo(() => sale + taxAmount, [sale, taxAmount]);

  const discountAmt = useMemo(() => {
    const d = Number(discountPrice) || 0;
    return Math.min(d, netSalePrice);
  }, [discountPrice, netSalePrice]);

  const priceAfterDiscount = useMemo(
    () => netSalePrice - discountAmt,
    [netSalePrice, discountAmt],
  );

  const creditHikeAmt = useMemo(() => {
    const hike = Number(creditHike) || 0;
    return availableForCredit ? (priceAfterDiscount * hike) / 100 : 0;
  }, [priceAfterDiscount, creditHike, availableForCredit]);

  const creditorPrice = useMemo(
    () => priceAfterDiscount + creditHikeAmt,
    [priceAfterDiscount, creditHikeAmt],
  );

  const showCreditFinal = availableForCredit && creditHikeAmt > 0;

  const handleFormSubmit = (formData) => {
    const id = getValues("id");
    const payload = {
      ...formData,
      originalPrice: formData.maximumRetailPrice,
      discountPrice: formData.assignedPrice,
      id: id || initialData?.id,
      taxAmount: Number(taxAmount.toFixed(2)),
      netSalePrice: Number(netSalePrice.toFixed(2)),
      discountAmount: Number(discountAmt.toFixed(2)),
      priceAfterDiscount: Number(priceAfterDiscount.toFixed(2)),
      creditHikeAmount: Number(creditHikeAmt.toFixed(2)),
      creditorPrice: showCreditFinal
        ? Number(creditorPrice.toFixed(2))
        : Number(priceAfterDiscount.toFixed(2)),
      finalPrice: showCreditFinal
        ? Number(creditorPrice.toFixed(2))
        : Number(priceAfterDiscount.toFixed(2)),
    };
    onSubmit(payload);
  };

  return (
    <div className="h-[75vh] overflow-y-auto py-6 bg-[var(--color-white)] rounded-xl pr-2">
      <div className="space-y-5">
        {initialData.name}
        <FormProvider {...methods}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormPhoneInput
              name="batchNumber"
              label="Batch No."
              type="batchno"
              required
              errors={errors.batchNumber}
            />
            <FormDateInput
              control={control}
              name="manufacturingDate"
              label="Manufacturing Date"
              error={errors.manufacturingDate}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormPhoneInput
              name="maximumRetailPrice"
              label="M.R.P"
              type="price"
              required
              errors={errors.maximumRetailPrice}
            />
            <FormPhoneInput
              name="assignedPrice"
              label="Sale Price (₹)"
              type="price"
              required
              errors={errors.assignedPrice}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SingleSelectInput
              name="taxRate"
              label="Tax Rate"
              options={[
                { label: "0%", value: 0 },
                { label: "5%", value: 5 },
                { label: "12%", value: 12 },
                { label: "18%", value: 18 },
                { label: "28%", value: 28 },
              ]}
              error={errors.taxRate}
            />
            <FormPhoneInput
              name="stockQuantity"
              label="Stock Quantity"
              type="number"
              errors={errors.stockQuantity}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SingleSelectInput
              name="isAvailableForCreditBuyers"
              label="Available for Credit Buyers"
              options={[
                { value: true, label: "Yes" },
                { value: false, label: "No" },
              ]}
              error={errors.isAvailableForCreditBuyers}
            />
            {availableForCredit && (
              <FormPhoneInput
                name="creditSaleHikePercentage"
                label="Credit Sale Hike (%)"
                type="percentage"
                required
                errors={errors.creditSaleHikePercentage?.message}
              />
            )}
          </div>

          {/* Row 5 — Credit Toggle & Credit Hike */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4"></div>

          {/* Row 3 — Sale Price & Discount Price */}

          {/* Row 4 — Tax Rate & Stock Quantity */}

          {/* ── Price Breakdown Panel ── */}
          <div
            className="rounded-xl border p-4 space-y-0"
            style={{
              borderColor: "var(--color-border)",
              backgroundColor: "var(--color-muted)",
            }}
          >
            {/* Header */}
            <p
              className="text-[10px] font-semibold uppercase tracking-widest pb-3"
              style={{ color: "var(--color-muted-text)" }}
            >
              Price Breakdown
            </p>

            {/* Sale Price */}
            <BreakdownRow label="Sale Price" value={`₹ ${sale.toFixed(2)}`} />

            {/* Tax */}
            <BreakdownRow
              label={`Tax (${tax}%)`}
              value={`+ ₹ ${taxAmount.toFixed(2)}`}
              muted
            />

            {/* Net Sale Price */}
            <BreakdownRow
              label={
                <span>
                  Net Sale Price{" "}
                  <span
                    className="text-[11px]"
                    style={{ color: "var(--color-muted-text)" }}
                  >
                    (incl. tax)
                  </span>
                </span>
              }
              value={`₹ ${netSalePrice.toFixed(2)}`}
              separator
              bold
            />

            {/* Discount */}
            {/* {discountAmt > 0 && (
              <>
                <BreakdownRow
                  label={`Discount (${discountPct}%)`}
                  value={`− ₹ ${discountAmt.toFixed(2)}`}
                  accent="secondary"
                />
                <BreakdownRow
                  label="Price after Discount"
                  value={`₹ ${priceAfterDiscount.toFixed(2)}`}
                  separator
                  bold
                />
              </>
            )} */}

            {/* Credit Hike */}
            {showCreditFinal && (
              <BreakdownRow
                label={`Credit Hike (${Number(creditHike) || 0}%)`}
                value={`+ ₹ ${creditHikeAmt.toFixed(2)}`}
                accent="primary"
              />
            )}

            {/* Final row */}
            <div
              className="flex justify-between items-center pt-3 mt-1 border-t-2"
              style={{ borderColor: "var(--color-border)" }}
            >
              <span
                className="text-sm font-bold"
                style={{ color: "var(--color-black)" }}
              >
                {showCreditFinal ? "Creditor Price" : "Final Price"}
              </span>
              <span
                className="text-base font-bold"
                style={{ color: "var(--color-primary)" }}
              >
                ₹{" "}
                {showCreditFinal
                  ? creditorPrice.toFixed(2)
                  : priceAfterDiscount.toFixed(2)}
              </span>
            </div>
          </div>

          {/* ── Product Status Toggle ── */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setValue("isActive", !isActive)}
              className="disabled:opacity-50 transition-opacity"
              aria-label="Toggle product status"
            >
              {isActive ? (
                <CheckSquare
                  size={20}
                  style={{ color: "var(--color-primary)" }}
                />
              ) : (
                <Square
                  size={20}
                  style={{ color: "var(--color-muted-text)" }}
                />
              )}
            </button>
            <span
              className="text-sm font-medium"
              style={{ color: "var(--color-black)" }}
            >
              Product Status{" "}
              <span
                className="font-semibold"
                style={{
                  color: isActive
                    ? "var(--color-primary)"
                    : "var(--color-error)",
                }}
              >
                ({isActive ? "Active" : "Inactive"})
              </span>
            </span>
          </div>

          <FormActions
            cancelLabel="Cancel"
            submitLabel={mode === "edit" ? "Update Product" : "Save Product"}
            onCancel={onClose}
            disabled={isSubmitting}
            loading={isSubmitting}
            onSubmit={handleSubmit(handleFormSubmit)}
          />
        </FormProvider>
      </div>
    </div>
  );
}
