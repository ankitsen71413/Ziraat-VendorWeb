import { FormProvider, useWatch, useFieldArray } from "react-hook-form";
import { useEffect, useMemo, useState } from "react";
import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import FormDateInput from "@/components/shared/custom-inputs/FormDateInput";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import { productSchema } from "../schema/product-form.schema";
import FormActions from "@/features/supplier-registration/vendorProfileCompletion/components/FormActions";
import { CheckSquare, Square, Layers } from "lucide-react";
import { BreakdownRow } from "../components/BreakdownRow";
import { useTaxRatesQuery } from "@/hooks/useProductsQuery";

// Blocks '.', ',', 'e', 'E', '+', '-' at the keystroke level (defense layer 1,
// works only if the underlying input forwards onKeyDown)
const blockDecimalKeys = (e) => {
  if (["e", "E", "+", "-", ".", ","].includes(e.key)) {
    e.preventDefault();
  }
};

// Strips anything non-digit (defense layer 2, works only if onChange is forwarded)
const sanitizeWholeNumber = (value) =>
  String(value ?? "").replace(/[^\d]/g, "");

const creditOptions = [
  { value: true, label: "Yes" },
  { value: false, label: "No" },
];

export default function ProductForm({
  initialData,
  onSubmit,
  mode = "add",
  onClose,
  isLoading,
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

  /* ---------------- TAX RATES (from API) ---------------- */
  const { data: taxRatesData, isLoading: taxRatesLoading } = useTaxRatesQuery();

  const taxOptions = useMemo(() => {
    if (!Array.isArray(taxRatesData)) return [];
    return taxRatesData.map((t) => ({
      value: t.rate,
      label: `${t.tagClassName} (${t.rate}%)`,
    }));
  }, [taxRatesData]);

  /* ---------------- VARIATIONS (from Admin product.variations) ---------------- */
  const getVariantLabel = (v) =>
    v?.name ||
    v?.normalizedName ||
    (Array.isArray(v?.optionCombinations) && v.optionCombinations.length > 0
      ? v.optionCombinations.map((c) => c.value).join(" ")
      : "") ||
    v?.value ||
    "Variant";

  const productVariations = useMemo(
    () => (Array.isArray(initialData?.variations) ? initialData.variations : []),
    [initialData],
  );

  const { fields: variationFields, replace } = useFieldArray({
    control,
    name: "variations",
  });

  // Only ONE variant chip open at a time — accordion style.
  // Closing a chip does NOT clear its values; it just hides the inputs.
  const [openVariantValue, setOpenVariantValue] = useState(
    productVariations.length > 0 ? getVariantLabel(productVariations[0]) : null,
  );

  const toggleVariant = (valueKey) => {
    setOpenVariantValue((prev) => (prev === valueKey ? null : valueKey));
  };

  const openIndex = variationFields.findIndex(
    (f) => f.value === openVariantValue,
  );

  /* ---------------- INITIAL DATA MAPPING ---------------- */

  useEffect(() => {
    if (mode === "add") {
      reset({
        productId:
          initialData?.uuid ??
          initialData?.id ??
          initialData?.productId ??
          null,
        isActive: true,
        variations: [],
      });

      if (productVariations.length > 0) {
        const mapped = productVariations.map((v, i) => ({
          id: 0,
          value: getVariantLabel(v),
          name: v.name || getVariantLabel(v),
          normalizedName:
            v.normalizedName ||
            getVariantLabel(v).toLowerCase().replace(/\s+/g, "-"),
          sku: v.sku || "",
          gtin: v.gtin || "",
          optionCombinations: Array.isArray(v.optionCombinations)
            ? v.optionCombinations
            : [],
          maximumRetailPrice: "",
          assignedPrice: "",
          taxRate: "",
          stockQuantity: "",
          isAvailableForCreditBuyers: true,
          creditSaleHikePercentage: "",
          sortIndex: i,
        }));
        replace(mapped);
        setOpenVariantValue(mapped[0].value);
      } else {
        setOpenVariantValue(null);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, initialData, productVariations, reset]);

  useEffect(() => {
    if (initialData && mode === "edit") {
      Object.entries(initialData).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          /* 🚫 Ignore discountPrice */
          if (key === "discountPrice") return;
          if (key === "variations") return; // handled separately below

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

      if (productVariations.length > 0) {
        const mapped = productVariations.map((ev, i) => ({
          id: ev.id || 0,
          value: getVariantLabel(ev),
          name: ev.name || getVariantLabel(ev),
          normalizedName:
            ev.normalizedName ||
            getVariantLabel(ev).toLowerCase().replace(/\s+/g, "-"),
          sku: ev.sku || "",
          gtin: ev.gtin || "",
          optionCombinations: Array.isArray(ev.optionCombinations)
            ? ev.optionCombinations
            : [],
          maximumRetailPrice: ev.maximumRetailPrice ?? "",
          assignedPrice: ev.assignedPrice ?? "",
          taxRate: ev.taxRate ?? "",
          stockQuantity: ev.stockQuantity ?? "",
          isAvailableForCreditBuyers: ev.isAvailableForCreditBuyers ?? true,
          creditSaleHikePercentage: ev.creditSaleHikePercentage ?? "",
          sortIndex: ev.sortIndex ?? i,
        }));
        replace(mapped);
        setOpenVariantValue(mapped[0].value);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialData, mode, productVariations, setValue]);

  const isActive = useWatch({ control, name: "isActive" });
  const watchedVariations = useWatch({ control, name: "variations" }) || [];

  // Shared batch info — entered once for all sizes.
  const batchNumberVal = useWatch({ control, name: "batchNumber" });
  const manufacturingDateVal = useWatch({ control, name: "manufacturingDate" });
  const expiryDateVal = useWatch({ control, name: "expiryDate" });
  const batchInfoFilled =
    !!batchNumberVal && !!manufacturingDateVal && !!expiryDateVal;

  /* ---------------- WHOLE-NUMBER ENFORCEMENT (form-state level) ----------------
     Watches RHF field values directly and strips any non-digit character the
     instant it appears in state, regardless of how FormPhoneInput wires its
     internals internally. */

  const totalStockTop = useWatch({ control, name: "stockQuantity" });

  useEffect(() => {
    if (
      totalStockTop === undefined ||
      totalStockTop === null ||
      totalStockTop === ""
    ) {
      return;
    }
    const raw = String(totalStockTop);
    const sanitized = sanitizeWholeNumber(raw);
    if (sanitized !== raw) {
      setValue("stockQuantity", sanitized, { shouldValidate: false });
    }
  }, [totalStockTop, setValue]);

  const variationQtySignature = watchedVariations
    .map((v) => v.stockQuantity ?? "")
    .join("|");

  useEffect(() => {
    watchedVariations.forEach((v, i) => {
      const raw = v.stockQuantity;
      if (raw === undefined || raw === null || raw === "") return;
      const rawStr = String(raw);
      const sanitized = sanitizeWholeNumber(rawStr);
      if (sanitized !== rawStr) {
        setValue(`variations.${i}.stockQuantity`, sanitized, {
          shouldValidate: false,
        });
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variationQtySignature, setValue]);

  /* ---------------- PLAIN PRODUCT BREAKDOWN (no size/weight options) --------- */
  const salePrice = useWatch({ control, name: "assignedPrice" });
  const taxRate = useWatch({ control, name: "taxRate" });
  const discountPrice = useWatch({ control, name: "discountPrice" });
  const creditHike = useWatch({ control, name: "creditSaleHikePercentage" });
  const availableForCredit = useWatch({
    control,
    name: "isAvailableForCreditBuyers",
  });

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

  /* ---------------- PER-VARIATION BREAKDOWN (only for the open size) --------- */
  const openVariationData =
    openIndex !== -1 ? watchedVariations[openIndex] : null;

  const vSale = Number(openVariationData?.assignedPrice) || 0;
  const vTax = Number(openVariationData?.taxRate) || 0;
  const vTaxAmount = (vSale * vTax) / 100;
  const vNetSalePrice = vSale + vTaxAmount;
  const vCreditAvailable =
    openVariationData?.isAvailableForCreditBuyers === true ||
    openVariationData?.isAvailableForCreditBuyers === "true";
  const vCreditHikeAmt = vCreditAvailable
    ? (vNetSalePrice *
        (Number(openVariationData?.creditSaleHikePercentage) || 0)) /
      100
    : 0;
  const vCreditorPrice = vNetSalePrice + vCreditHikeAmt;
  const vShowCreditFinal = vCreditAvailable && vCreditHikeAmt > 0;

  const handleFormSubmit = (formData) => {
    const id = getValues("id");

    const touchedVariations = (formData.variations || []).filter(
      (v) => v.stockQuantity !== "" && v.stockQuantity !== undefined,
    );

    if (productVariations.length > 0 && touchedVariations.length > 0) {
      const builtVariations = touchedVariations.map((v, i) => {
        const rowSale = Number(v.assignedPrice) || 0;
        const rowTax = Number(v.taxRate) || 0;
        const rowNet = rowSale + (rowSale * rowTax) / 100;
        const rowCreditAvail =
          v.isAvailableForCreditBuyers === true ||
          v.isAvailableForCreditBuyers === "true";
        const rowCreditAmt = rowCreditAvail
          ? (rowNet * (Number(v.creditSaleHikePercentage) || 0)) / 100
          : 0;

        return {
          id: v.id || 0,
          name: v.name || v.value,
          normalizedName:
            v.normalizedName || v.value.toLowerCase().replace(/\s+/g, "-"),
          sku: v.sku || "",
          gtin: v.gtin || "",
          maximumRetailPrice: Number(v.maximumRetailPrice) || 0,
          assignedPrice: rowSale,
          discountPrice: rowSale,
          taxRate: rowTax,
          creditSaleHikePercentage: Number(v.creditSaleHikePercentage) || 0,
          netSalePriceForZiraat: Number(rowNet.toFixed(2)),
          salePriceForCreditor: rowCreditAvail
            ? Number((rowNet + rowCreditAmt).toFixed(2))
            : null,
          isAvailableForCreditBuyers: rowCreditAvail,
          stockQuantity: Number(v.stockQuantity) || 0,
          isActive: formData.isActive ?? true,
          sortIndex: v.sortIndex ?? i,
          optionCombinations: Array.isArray(v.optionCombinations)
            ? v.optionCombinations
            : [],
        };
      });

      // Base product-level fields mirror whichever size was filled in first.
      const base = touchedVariations[0];
      const totalStock = builtVariations.reduce(
        (sum, v) => sum + v.stockQuantity,
        0,
      );

      const payload = {
        productId: formData.productId,
        id: id || initialData?.id,
        batchNumber: formData.batchNumber,
        manufacturingDate: formData.manufacturingDate,
        expiryDate: formData.expiryDate,
        maximumRetailPrice: Number(base?.maximumRetailPrice) || 0,
        assignedPrice: Number(base?.assignedPrice) || 0,
        discountPrice: Number(base?.assignedPrice) || 0,
        taxRate: Number(base?.taxRate) || 0,
        creditSaleHikePercentage: Number(base?.creditSaleHikePercentage) || 0,
        isAvailableForCreditBuyers:
          base?.isAvailableForCreditBuyers === true ||
          base?.isAvailableForCreditBuyers === "true",
        stockQuantity: totalStock,
        isActive: formData.isActive ?? true,
        netSalePriceForZiraat:
          builtVariations[0]?.netSalePriceForZiraat ?? null,
        salePriceForCreditor: builtVariations[0]?.salePriceForCreditor ?? null,
        variations: builtVariations,
      };

      onSubmit(payload);
      return;
    }

    // Plain product (no size/weight options) — unchanged single-price flow.
    const finalPrice = Number(priceAfterDiscount.toFixed(2));
    const creditorFinal = Number(creditorPrice.toFixed(2));

    const payload = {
      ...formData,
      expiryDate: formData.expiryDate,
      originalPrice: formData.maximumRetailPrice,
      discountPrice: formData.assignedPrice,
      id: id || initialData?.id,
      netSalePriceForZiraat: Number(netSalePrice.toFixed(2)),
      salePriceForCreditor: availableForCredit ? creditorFinal : null,
      variations: [],
    };

    onSubmit(payload);
  };

  const handleFormInvalid = (formErrors) => {
    if (Array.isArray(formErrors?.variations)) {
      const firstErrIdx = formErrors.variations.findIndex(Boolean);
      if (firstErrIdx !== -1 && variationFields[firstErrIdx]) {
        setOpenVariantValue(variationFields[firstErrIdx].value);
      }
    }
  };

  return (
    <div className="h-[75vh] overflow-y-auto py-2 bg-[var(--color-white)] rounded-xl pr-2">
      <div className="space-y-2">
        {(initialData?.name || initialData?.productName) && (
          <div className=" flex items-center justify-between gap-3">
            <div className="">
              <h2
                className="text-sm sm:text-lg font-medium leading-tight tracking-tight"
                style={{ color: "var(--color-black)" }}
              >
                {initialData.name || initialData.productName}
              </h2>
            </div>
          </div>
        )}
        <FormProvider {...methods}>
          {/* ── VARIATIONS AT TOP (Admin-created variants) ── */}
          {productVariations.length > 0 && variationFields.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Layers size={16} style={{ color: "var(--color-primary)" }} />
                <h3
                  className="text-sm font-semibold"
                  style={{ color: "var(--color-black)" }}
                >
                  Select Variant
                </h3>
              </div>

              <p
                className="text-xs"
                style={{ color: "var(--color-muted-text)" }}
              >
                Tap a variant to add its pricing and stock
              </p>

              {/* Chip row — one small toggle button per size */}
              <div className="flex flex-wrap gap-2">
                {variationFields.map((field, index) => {
                  const isOpen = openVariantValue === field.value;
                  const rowQty = watchedVariations[index]?.stockQuantity;
                  const hasQty = rowQty !== "" && rowQty !== undefined;

                  return (
                    <button
                      key={field.id}
                      type="button"
                      onClick={() => toggleVariant(field.value)}
                      className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors"
                      style={
                        isOpen
                          ? {
                              backgroundColor: "var(--color-primary)",
                              borderColor: "var(--color-primary)",
                              color: "var(--color-white)",
                            }
                          : {
                              backgroundColor: hasQty
                                ? "var(--color-primary-light)"
                                : "transparent",
                              borderColor: "var(--color-border)",
                              color: hasQty
                                ? "var(--color-primary)"
                                : "var(--color-black)",
                            }
                      }
                    >
                      {field.value}
                      {hasQty && <span className="opacity-80">· {rowQty}</span>}
                    </button>
                  );
                })}
              </div>

              {/* Only the currently open chip's inputs render */}
              {openIndex !== -1 && (
                <div
                  className="rounded-xl border p-4 space-y-4"
                  style={{ borderColor: "var(--color-border)" }}
                >
                  <span
                    className="inline-block text-xs font-semibold px-2 py-1 rounded-full"
                    style={{
                      backgroundColor: "var(--color-primary-light)",
                      color: "var(--color-primary)",
                    }}
                  >
                    {variationFields[openIndex].value}
                  </span>

                  {/* Shared batch/date fields stay editable while updating. */}
                  {mode === "edit" || !batchInfoFilled ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormPhoneInput
                        name="batchNumber"
                        label="Batch No."
                        type="batchNo"
                        required
                        errors={errors.batchNumber}
                      />
                      <FormDateInput
                        control={control}
                        name="manufacturingDate"
                        label="Manufacturing Date"
                        error={errors.manufacturingDate?.message}
                      />
                      <FormDateInput
                        control={control}
                        name="expiryDate"
                        label="Expiry Date"
                        min={manufacturingDateVal || undefined}
                        error={errors.expiryDate?.message}
                      />
                    </div>
                  ) : (
                    <p
                      className="text-xs"
                      style={{ color: "var(--color-muted-text)" }}
                    >
                      Batch {batchNumberVal} · Mfg {manufacturingDateVal} · Exp{" "}
                      {expiryDateVal}
                    </p>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormPhoneInput
                      name={`variations.${openIndex}.maximumRetailPrice`}
                      label="M.R.P"
                      type="price"
                      required
                      errors={
                        errors.variations?.[openIndex]?.maximumRetailPrice
                      }
                    />
                    <FormPhoneInput
                      name={`variations.${openIndex}.assignedPrice`}
                      label="Sale Price (₹)"
                      type="price"
                      required
                      errors={errors.variations?.[openIndex]?.assignedPrice}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <SingleSelectInput
                      name={`variations.${openIndex}.taxRate`}
                      label="Tax Rate"
                      options={taxOptions}
                      isLoading={taxRatesLoading}
                      error={errors.variations?.[openIndex]?.taxRate}
                    />
                    <FormPhoneInput
                      name={`variations.${openIndex}.stockQuantity`}
                      label="Stock Available"
                      type="number"
                      required
                      errors={errors.variations?.[openIndex]?.stockQuantity}
                      onKeyDown={blockDecimalKeys}
                      onChange={(e) => {
                        e.target.value = sanitizeWholeNumber(e.target.value);
                      }}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <SingleSelectInput
                      name={`variations.${openIndex}.isAvailableForCreditBuyers`}
                      label="Available for Credit Buyers"
                      options={creditOptions}
                      error={
                        errors.variations?.[openIndex]
                          ?.isAvailableForCreditBuyers
                      }
                    />
                    {vCreditAvailable && (
                      <FormPhoneInput
                        name={`variations.${openIndex}.creditSaleHikePercentage`}
                        label="Credit Sale Hike (%)"
                        type="percentage"
                        required
                        errors={
                          errors.variations?.[openIndex]
                            ?.creditSaleHikePercentage
                        }
                      />
                    )}
                  </div>

                  {/* This size's own price breakdown — separate from every other size */}
                  <div
                    className="rounded-xl border p-4 space-y-0"
                    style={{
                      borderColor: "var(--color-border)",
                      backgroundColor: "var(--color-muted)",
                    }}
                  >
                    <p
                      className="text-[10px] font-semibold uppercase tracking-widest pb-3"
                      style={{ color: "var(--color-muted-text)" }}
                    >
                      Price Breakdown — {variationFields[openIndex].value}
                    </p>

                    <BreakdownRow
                      label="Sale Price"
                      value={`₹ ${vSale.toFixed(2)}`}
                    />

                    <BreakdownRow
                      label={`Tax (${vTax}%)`}
                      value={`+ ₹ ${vTaxAmount.toFixed(2)}`}
                      muted
                    />

                    <BreakdownRow
                      label={
                        <span>
                          Net Sale Price For Ziraat{" "}
                          <span
                            className="text-[11px]"
                            style={{ color: "var(--color-muted-text)" }}
                          >
                            (incl. tax)
                          </span>
                        </span>
                      }
                      value={`₹ ${vNetSalePrice.toFixed(2)}`}
                      separator
                      bold
                    />

                    {vShowCreditFinal && (
                      <BreakdownRow
                        label={`Credit Hike (${
                          Number(openVariationData?.creditSaleHikePercentage) ||
                          0
                        }%)`}
                        value={`+ ₹ ${vCreditHikeAmt.toFixed(2)}`}
                        accent="primary"
                      />
                    )}

                    <div
                      className="flex justify-between items-center pt-3 mt-1 border-t-2"
                      style={{ borderColor: "var(--color-border)" }}
                    >
                      <span
                        className="text-sm font-bold"
                        style={{ color: "var(--color-black)" }}
                      >
                        {vShowCreditFinal ? "Creditor Price" : "Final Price"}
                      </span>
                      <span
                        className="text-base font-bold"
                        style={{ color: "var(--color-primary)" }}
                      >
                        ₹{" "}
                        {vShowCreditFinal
                          ? vCreditorPrice.toFixed(2)
                          : vNetSalePrice.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── PLAIN PRODUCT FIELDS (only when there are no size/weight options) ── */}
          {productVariations.length === 0 && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormPhoneInput
                  name="batchNumber"
                  label="Batch No."
                  type="batchNo"
                  required
                  errors={errors.batchNumber}
                />
                <FormDateInput
                  control={control}
                  name="manufacturingDate"
                  label="Manufacturing Date"
                  error={errors.manufacturingDate?.message}
                />
                <FormDateInput
                  control={control}
                  name="expiryDate"
                  label="Expiry Date"
                  min={manufacturingDateVal || undefined}
                  error={errors.expiryDate?.message}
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
                  options={taxOptions}
                  isLoading={taxRatesLoading}
                  error={errors.taxRate}
                />
                <FormPhoneInput
                  name="stockQuantity"
                  label="Stock Quantity"
                  type="number"
                  errors={errors.stockQuantity}
                  onKeyDown={blockDecimalKeys}
                  onChange={(e) => {
                    e.target.value = sanitizeWholeNumber(e.target.value);
                  }}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SingleSelectInput
                  name="isAvailableForCreditBuyers"
                  label="Available for Credit Buyers"
                  options={creditOptions}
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

              <div
                className="rounded-xl border p-4 space-y-0"
                style={{
                  borderColor: "var(--color-border)",
                  backgroundColor: "var(--color-muted)",
                }}
              >
                <p
                  className="text-[10px] font-semibold uppercase tracking-widest pb-3"
                  style={{ color: "var(--color-muted-text)" }}
                >
                  Price Breakdown
                </p>

                <BreakdownRow
                  label="Sale Price"
                  value={`₹ ${sale.toFixed(2)}`}
                />

                <BreakdownRow
                  label={`Tax (${tax}%)`}
                  value={`+ ₹ ${taxAmount.toFixed(2)}`}
                  muted
                />

                <BreakdownRow
                  label={
                    <span>
                      Net Sale Price For Ziraat{" "}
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

                {showCreditFinal && (
                  <BreakdownRow
                    label={`Credit Hike (${Number(creditHike) || 0}%)`}
                    value={`+ ₹ ${creditHikeAmt.toFixed(2)}`}
                    accent="primary"
                  />
                )}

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
            </>
          )}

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
            disabled={isSubmitting || isLoading}
            loading={isSubmitting || isLoading}
            onSubmit={handleSubmit(handleFormSubmit, handleFormInvalid)}
          />
        </FormProvider>
      </div>
    </div>
  );
}
