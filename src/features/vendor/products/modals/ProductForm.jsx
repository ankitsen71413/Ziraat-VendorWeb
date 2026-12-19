import { FormProvider, useWatch, useFieldArray } from "react-hook-form";
import { useEffect, useMemo, useState } from "react";
import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import FormDateInput from "@/components/shared/custom-inputs/FormDateInput";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import { productSchema } from "../schema/product-form.schema";
import FormActions from "@/features/supplier-registration/vendorProfileCompletion/components/FormActions";
import { CheckSquare, Square, Layers, Plus, X } from "lucide-react";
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

  const getVariantSignature = (v) => {
    const combos = Array.isArray(v?.optionCombinations)
      ? v.optionCombinations
      : [];
    const normalized = combos
      .filter((c) => c?.optionId && c?.value)
      .map((c) => `${c.optionId}:${String(c.value).trim().toLowerCase()}`)
      .sort()
      .join("|");
    return normalized || getVariantLabel(v).trim().toLowerCase();
  };

  const savedVariations = useMemo(
    () => (Array.isArray(initialData?.variations) ? initialData.variations : []),
    [initialData],
  );

  const productVariations = useMemo(() => {
    const catalog = Array.isArray(initialData?.catalogVariations) && initialData.catalogVariations.length > 0
      ? initialData.catalogVariations
      : savedVariations;
    return catalog;
  }, [initialData, savedVariations]);

  const {
    fields: variationFields,
    replace,
    append,
    remove,
  } = useFieldArray({
    control,
    name: "variations",
  });

  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [viewCreditBreakdown, setViewCreditBreakdown] = useState(false);
  const openIndex =
    variationFields.length > 0
      ? Math.min(activeTabIndex, variationFields.length - 1)
      : -1;

  const buildVariationRow = (v, index, existing = null) => {
    const label = getVariantLabel(v);
    return {
      id: existing?.id ?? 0,
      value: label,
      name: v?.name || label,
      normalizedName:
        v?.normalizedName || label.toLowerCase().replace(/\s+/g, "-"),
      sku: v?.sku || "",
      gtin: v?.gtin || "",
      optionCombinations: Array.isArray(v?.optionCombinations)
        ? v.optionCombinations
        : [],
      batchNumber: existing?.batchNumber ?? (existing ? initialData?.batchNumber ?? "" : ""),
      manufacturingDate: (existing?.manufacturingDate ?? (existing ? initialData?.manufacturingDate : null))
        ? new Date(existing?.manufacturingDate ?? initialData?.manufacturingDate).toISOString().split("T")[0]
        : "",
      expiryDate: (existing?.expiryDate ?? (existing ? initialData?.expiryDate : null))
        ? new Date(existing?.expiryDate ?? initialData?.expiryDate).toISOString().split("T")[0]
        : "",
      maximumRetailPrice: existing?.maximumRetailPrice ?? "",
      assignedPrice: existing?.assignedPrice ?? "",
      taxRate: existing?.taxRate ?? "",
      stockQuantity: existing?.stockQuantity ?? "",
      isAvailableForCreditBuyers:
        existing?.isAvailableForCreditBuyers ?? true,
      creditSaleHikePercentage: existing?.creditSaleHikePercentage ?? "",
      sortIndex: v?.sortIndex ?? index,
    };
  };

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
        const firstTab = buildVariationRow(productVariations[0], 0);
        replace([firstTab]);
        setActiveTabIndex(0);
      } else {
        setActiveTabIndex(0);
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

      if (savedVariations.length > 0) {
        const mapped = savedVariations.map((ev, i) => {
          const evSig = getVariantSignature(ev);
          const evLabel = getVariantLabel(ev);
          const matchedCatalog =
            productVariations.find((cv) => getVariantSignature(cv) === evSig) ||
            productVariations.find((cv) => getVariantLabel(cv) === evLabel);
          return buildVariationRow(matchedCatalog || ev, i, ev);
        });
        replace(mapped);
        setActiveTabIndex(0);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialData, mode, productVariations, setValue]);

  const isActive = useWatch({ control, name: "isActive" });
  const watchedVariations = useWatch({ control, name: "variations" }) || [];

  // Used for plain (non-variant) product date validation min bound.
  const manufacturingDateVal = useWatch({ control, name: "manufacturingDate" });
  const todayStr = useMemo(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  }, []);
  const getMinExpiryDate = (mfgDate) =>
    mfgDate && mfgDate > todayStr ? mfgDate : todayStr;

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
  const maximumRetailPriceVal = useWatch({
    control,
    name: "maximumRetailPrice",
  });
  const salePrice = useWatch({ control, name: "assignedPrice" });
  const taxRate = useWatch({ control, name: "taxRate" });
  const discountPrice = useWatch({ control, name: "discountPrice" });
  const creditHike = useWatch({ control, name: "creditSaleHikePercentage" });
  const availableForCredit = useWatch({
    control,
    name: "isAvailableForCreditBuyers",
  });

  const mrp = Number(maximumRetailPriceVal) || 0;
  const sale = Number(salePrice) || 0;
  const tax = Number(taxRate) || 0;

  const taxAmount = useMemo(() => (sale * tax) / 100, [sale, tax]);
  const netSalePrice = useMemo(() => sale + taxAmount, [sale, taxAmount]);
  const mrpDiscountAmount = useMemo(
    () => (mrp > 0 ? Math.max(0, mrp - netSalePrice) : 0),
    [mrp, netSalePrice],
  );
  const mrpDiscountPercent = useMemo(
    () => (mrp > 0 ? (mrpDiscountAmount / mrp) * 100 : 0),
    [mrp, mrpDiscountAmount],
  );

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

  const showCreditView = Boolean(availableForCredit && viewCreditBreakdown);
  const activeFinalPrice = showCreditView ? creditorPrice : priceAfterDiscount;
  const activeDiscountAmount =
    mrp > 0 ? Math.max(0, mrp - activeFinalPrice) : 0;
  const activeDiscountPercent =
    mrp > 0 ? (activeDiscountAmount / mrp) * 100 : 0;

  /* ---------------- PER-VARIATION BREAKDOWN (only for the open size) --------- */
  const openVariationData =
    openIndex !== -1 ? watchedVariations[openIndex] : null;

  const vMrp = Number(openVariationData?.maximumRetailPrice) || 0;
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
  const vShowCreditView = Boolean(vCreditAvailable && viewCreditBreakdown);
  const vActiveFinalPrice = vShowCreditView ? vCreditorPrice : vNetSalePrice;
  const vActiveDiscountAmount =
    vMrp > 0 ? Math.max(0, vMrp - vActiveFinalPrice) : 0;
  const vActiveDiscountPercent =
    vMrp > 0 ? (vActiveDiscountAmount / vMrp) * 100 : 0;

  const handleFormSubmit = async (formData) => {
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
          batchNumber: v.batchNumber || "",
          manufacturingDate: v.manufacturingDate || null,
          expiryDate: v.expiryDate || null,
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
        batchNumber: base?.batchNumber || "",
        manufacturingDate: base?.manufacturingDate || null,
        expiryDate: base?.expiryDate || null,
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

      await onSubmit(payload);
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

    await onSubmit(payload);
  };

  const handleAddMoreVariant = () => {
    const usedSignatures = new Set(
      watchedVariations.map((v) => getVariantSignature(v)).filter(Boolean),
    );
    const nextVariant = productVariations.find(
      (pv) => !usedSignatures.has(getVariantSignature(pv)),
    );
    if (!nextVariant) return;
    const nextIdx = variationFields.length;
    append(buildVariationRow(nextVariant, nextIdx));
    setActiveTabIndex(nextIdx);
  };

  const handleRemoveVariantTab = (idx) => {
    if (variationFields.length <= 1) return;
    remove(idx);
    setActiveTabIndex((prev) => {
      if (prev > idx) return prev - 1;
      if (prev === idx) return Math.max(0, idx - 1);
      return prev;
    });
  };

  const handleSelectVariantForTab = (tabIdx, chosenLabel) => {
    const found = productVariations.find(
      (pv) => getVariantLabel(pv) === chosenLabel,
    );
    if (!found) return;
    setValue(`variations.${tabIdx}.value`, chosenLabel);
    setValue(`variations.${tabIdx}.name`, found.name || chosenLabel);
    setValue(
      `variations.${tabIdx}.normalizedName`,
      found.normalizedName || chosenLabel.toLowerCase().replace(/\s+/g, "-"),
    );
    setValue(`variations.${tabIdx}.sku`, found.sku || "");
    setValue(`variations.${tabIdx}.gtin`, found.gtin || "");
    setValue(
      `variations.${tabIdx}.optionCombinations`,
      Array.isArray(found.optionCombinations) ? found.optionCombinations : [],
    );
    setValue(`variations.${tabIdx}.sortIndex`, found.sortIndex ?? tabIdx);
  };

  const handleFormInvalid = (formErrors) => {
    if (Array.isArray(formErrors?.variations)) {
      const firstErrIdx = formErrors.variations.findIndex(Boolean);
      if (firstErrIdx !== -1 && variationFields[firstErrIdx]) {
        setActiveTabIndex(firstErrIdx);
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
          {/* ── VARIATIONS AT TOP (Variant Tabs + Add More Variant) ── */}
          {productVariations.length > 0 && variationFields.length > 0 && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Layers size={16} style={{ color: "var(--color-primary)" }} />
                  <h3
                    className="text-sm font-semibold"
                    style={{ color: "var(--color-black)" }}
                  >
                    Product Variants ({variationFields.length}/{productVariations.length})
                  </h3>
                </div>

                {variationFields.length < productVariations.length && (
                  <button
                    type="button"
                    onClick={handleAddMoreVariant}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors cursor-pointer"
                    style={{
                      backgroundColor: "var(--color-primary)",
                      borderColor: "var(--color-primary)",
                      color: "var(--color-white)",
                    }}
                  >
                    <Plus size={14} />
                    <span>Add More Variant</span>
                  </button>
                )}
              </div>

              <p
                className="text-xs"
                style={{ color: "var(--color-muted-text)" }}
              >
                Choose a variant and enter its pricing &amp; stock. Click &ldquo;Add More Variant&rdquo; to configure additional variants and save all together.
              </p>

              {/* Variant Tabs */}
              <div className="flex flex-wrap gap-2">
                {variationFields.map((field, index) => {
                  const isOpen = openIndex === index;
                  const tabLabel = watchedVariations[index]?.value || field.value;
                  const rowQty = watchedVariations[index]?.stockQuantity;
                  const hasQty = rowQty !== "" && rowQty !== undefined;

                  return (
                    <div
                      key={field.id}
                      className="inline-flex items-center rounded-full border transition-colors overflow-hidden"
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
                      <button
                        type="button"
                        onClick={() => setActiveTabIndex(index)}
                        className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 cursor-pointer"
                      >
                        <span>
                          Variant {index + 1}: {tabLabel}
                        </span>
                        {hasQty && <span className="opacity-80">· {rowQty}</span>}
                      </button>
                      {variationFields.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveVariantTab(index)}
                          title="Remove variant tab"
                          className="pr-2.5 pl-1 py-1.5 opacity-80 hover:opacity-100 cursor-pointer"
                        >
                          <X size={12} />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Active Variant Tab Content */}
              {openIndex !== -1 && (
                <div
                  key={openIndex}
                  className="rounded-xl border p-4 space-y-4"
                  style={{ borderColor: "var(--color-border)" }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="w-full sm:w-1/2">
                      <label
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: "var(--color-black)" }}
                      >
                        Choose Variant <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={
                          watchedVariations[openIndex]?.value ||
                          variationFields[openIndex].value
                        }
                        onChange={(e) =>
                          handleSelectVariantForTab(openIndex, e.target.value)
                        }
                        className="w-full rounded-lg border px-3 py-2 text-sm bg-white"
                        style={{
                          borderColor: "var(--color-border)",
                          color: "var(--color-black)",
                        }}
                      >
                        {productVariations.map((pv) => {
                          const label = getVariantLabel(pv);
                          const pvSig = getVariantSignature(pv);
                          const usedElsewhere = watchedVariations.some(
                            (wv, i) =>
                              i !== openIndex &&
                              getVariantSignature(wv) === pvSig,
                          );
                          return (
                            <option
                              key={pvSig || label}
                              value={label}
                              disabled={usedElsewhere}
                            >
                              {label}
                              {usedElsewhere ? " (already added)" : ""}
                            </option>
                          );
                        })}
                      </select>
                    </div>
                    <span
                      className="inline-block self-start sm:self-end text-xs font-semibold px-2.5 py-1.5 rounded-full"
                      style={{
                        backgroundColor: "var(--color-primary-light)",
                        color: "var(--color-primary)",
                      }}
                    >
                      Tab {openIndex + 1} of {variationFields.length}
                    </span>
                  </div>

                  {/* Per-variant batch & date fields — independent for each variant */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormPhoneInput
                      name={`variations.${openIndex}.batchNumber`}
                      label="Batch No."
                      type="batchNo"
                      required
                      errors={errors.variations?.[openIndex]?.batchNumber}
                    />
                    <FormDateInput
                      control={control}
                      name={`variations.${openIndex}.manufacturingDate`}
                      label="Manufacturing Date"
                      error={errors.variations?.[openIndex]?.manufacturingDate?.message}
                    />
                    <FormDateInput
                      control={control}
                      name={`variations.${openIndex}.expiryDate`}
                      label="Expiry Date"
                      min={getMinExpiryDate(watchedVariations[openIndex]?.manufacturingDate)}
                      error={errors.variations?.[openIndex]?.expiryDate?.message}
                    />
                  </div>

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
                    <div className="flex items-center justify-between gap-2 pb-3">
                      <p
                        className="text-[10px] font-semibold uppercase tracking-widest"
                        style={{ color: "var(--color-muted-text)" }}
                      >
                        Price Breakdown — {variationFields[openIndex].value}
                      </p>
                      {vCreditAvailable && (
                        <button
                          type="button"
                          onClick={() =>
                            setViewCreditBreakdown((prev) => !prev)
                          }
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition cursor-pointer"
                          style={{
                            borderColor: "var(--color-primary)",
                            backgroundColor: viewCreditBreakdown
                              ? "var(--color-primary)"
                              : "var(--color-white)",
                            color: viewCreditBreakdown
                              ? "var(--color-white)"
                              : "var(--color-primary)",
                          }}
                        >
                          {viewCreditBreakdown
                            ? "View for cash buyers"
                            : "View for credit buyers"}
                        </button>
                      )}
                    </div>

                    <BreakdownRow
                      label="Sale Price"
                      value={`₹ ${vSale.toFixed(2)}`}
                    />

                    <BreakdownRow
                      label={`Tax (${vTax}%)`}
                      value={`+ ₹ ${vTaxAmount.toFixed(2)}`}
                      muted
                    />

                    {!vShowCreditView && (
                      <BreakdownRow
                        label={`Discount (${Number(vActiveDiscountPercent.toFixed(2))}%)`}
                        value={`₹ ${vActiveDiscountAmount.toFixed(2)}`}
                        accent="primary"
                      />
                    )}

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

                    {vShowCreditView && (
                      <>
                        <BreakdownRow
                          label={`Credit Hike (${
                            Number(
                              openVariationData?.creditSaleHikePercentage,
                            ) || 0
                          }%)`}
                          value={`+ ₹ ${vCreditHikeAmt.toFixed(2)}`}
                          accent="primary"
                        />
                        <BreakdownRow
                          label={`Discount (${Number(vActiveDiscountPercent.toFixed(2))}%)`}
                          value={`₹ ${vActiveDiscountAmount.toFixed(2)}`}
                          accent="primary"
                        />
                      </>
                    )}

                    <div
                      className="flex justify-between items-center pt-3 mt-1 border-t-2"
                      style={{ borderColor: "var(--color-border)" }}
                    >
                      <span
                        className="text-sm font-bold"
                        style={{ color: "var(--color-black)" }}
                      >
                        {vShowCreditView ? "Creditor Price" : "Final Price"}
                      </span>
                      <span
                        className="text-base font-bold"
                        style={{ color: "var(--color-primary)" }}
                      >
                        ₹ {vActiveFinalPrice.toFixed(2)}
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
                  min={getMinExpiryDate(manufacturingDateVal)}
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
                <div className="flex items-center justify-between gap-2 pb-3">
                  <p
                    className="text-[10px] font-semibold uppercase tracking-widest"
                    style={{ color: "var(--color-muted-text)" }}
                  >
                    Price Breakdown
                  </p>
                  {availableForCredit && (
                    <button
                      type="button"
                      onClick={() => setViewCreditBreakdown((prev) => !prev)}
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition cursor-pointer"
                      style={{
                        borderColor: "var(--color-primary)",
                        backgroundColor: viewCreditBreakdown
                          ? "var(--color-primary)"
                          : "var(--color-white)",
                        color: viewCreditBreakdown
                          ? "var(--color-white)"
                          : "var(--color-primary)",
                      }}
                    >
                      {viewCreditBreakdown
                        ? "View for cash buyers"
                        : "View for credit buyers"}
                    </button>
                  )}
                </div>

                <BreakdownRow
                  label="Sale Price"
                  value={`₹ ${sale.toFixed(2)}`}
                />

                <BreakdownRow
                  label={`Tax (${tax}%)`}
                  value={`+ ₹ ${taxAmount.toFixed(2)}`}
                  muted
                />

                {!showCreditView && (
                  <BreakdownRow
                    label={`Discount (${Number(activeDiscountPercent.toFixed(2))}%)`}
                    value={`₹ ${activeDiscountAmount.toFixed(2)}`}
                    accent="primary"
                  />
                )}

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

                {showCreditView && (
                  <>
                    <BreakdownRow
                      label={`Credit Hike (${Number(creditHike) || 0}%)`}
                      value={`+ ₹ ${creditHikeAmt.toFixed(2)}`}
                      accent="primary"
                    />
                    <BreakdownRow
                      label={`Discount (${Number(activeDiscountPercent.toFixed(2))}%)`}
                      value={`₹ ${activeDiscountAmount.toFixed(2)}`}
                      accent="primary"
                    />
                  </>
                )}

                <div
                  className="flex justify-between items-center pt-3 mt-1 border-t-2"
                  style={{ borderColor: "var(--color-border)" }}
                >
                  <span
                    className="text-sm font-bold"
                    style={{ color: "var(--color-black)" }}
                  >
                    {showCreditView ? "Creditor Price" : "Final Price"}
                  </span>
                  <span
                    className="text-base font-bold"
                    style={{ color: "var(--color-primary)" }}
                  >
                    ₹ {activeFinalPrice.toFixed(2)}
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
