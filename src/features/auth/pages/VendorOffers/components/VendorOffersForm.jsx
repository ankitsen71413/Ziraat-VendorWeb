import { useEffect, useState } from "react";
import { FormProvider } from "react-hook-form";
import { Boxes, CheckSquare, Plus, Square } from "lucide-react";

import { useZodForm } from "@/features/supplier-registration/hooks/useZodForm";

import { VendorOffersSchema } from "../Schmas/VendorOffersSchema";
import ProductSelectionModal from "./ProductSelectionModal";
import FormTextArea from "@/components/shared/custom-inputs/FormTextArea";
import FormNumberInput from "@/components/shared/custom-inputs/FormPhoneInput";
import FormDatePicker from "@/components/shared/custom-inputs/FormDateInput";
import FormActions from "@/features/supplier-registration/vendorProfileCompletion/components/FormActions";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput copy";
import { toast } from "react-toastify";

const APPLY_OPTIONS = [
  { label: "Fixed amount discount for whole cart", value: "cart_fixed" },
  { label: "Percent of product price discount", value: "by_percent" },
];

const EMPTY_FORM_VALUES = {
  id: undefined,
  name: "",
  couponCode: "",
  description: "",
  usageLimitPerCoupon: "",
  usageLimitPerCustomer: "",
  startDate: "",
  endDate: "",
  apply: "",
  discountAmount: "",
  maxDiscountAmount: "",
  isActive: true,
  productIds: [],
};

export default function VendorOffersForm({
  initialData,
  onSubmit,
  mode = "add",
  onClose,
  isLoading,
  availableProducts = [],
}) {
  const methods = useZodForm(VendorOffersSchema);
  const {
    handleSubmit,
    setValue,
    getValues,
    watch,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = methods;

  const [isProductModalOpen, setProductModalOpen] = useState(false);

  const isActive = watch("isActive");
  const selectedProductIds = watch("productIds") || [];
  const selectedProducts = availableProducts.filter((p) =>
    selectedProductIds.includes(p.id),
  );

  // ── Sync form with mode / initialData ──
  useEffect(() => {
    if (mode === "edit" && initialData) {
      reset({
        id: initialData.id,
        name: initialData.name || "",
        couponCode: initialData.couponCode || "",
        description: initialData.description || "",
        usageLimitPerCoupon: initialData.usageLimitPerCoupon ?? "",
        usageLimitPerCustomer: initialData.usageLimitPerCustomer ?? "",
        startDate: initialData.startOn ? initialData.startOn.slice(0, 10) : "",
        endDate: initialData.endOn ? initialData.endOn.slice(0, 10) : "",
        apply: initialData.ruleToApply || initialData.apply || "",
        discountAmount: initialData.discountAmount ?? "",
        maxDiscountAmount: initialData.maxDiscountAmount ?? "",
        isActive: initialData.isActive ?? true,
        productIds:
          initialData.productIds ||
          initialData.products?.map((p) => p.id) ||
          [],
      });
    } else if (mode === "add") {
      reset(EMPTY_FORM_VALUES);
    }
  }, [mode, initialData, reset]);

  const handleFormSubmit = (formData) => {
    const id = getValues("id");

    // ── Require at least one product when discount applies "by percent" ──
    // Only enforced when creating a new offer, not when updating an existing one.
    if (
      mode === "add" &&
      formData.apply === "by_percent" &&
      (!formData.productIds || formData.productIds.length === 0)
    ) {
      toast.error(
        "Please select the products upon which you want to apply this.",
      );
      return;
    }

    // ── Build products array in the exact shape the API expects ──
    // isPublished is always sent as true, statically, for every product.
    const products = selectedProducts.map((p) => ({
      id: p.id,
      name: p.name,
      isPublished: true,
    }));

    // ── Final payload — same flat shape for both POST and PUT ──
    const payload = {
      id: id || initialData?.id || 0,
      name: formData.name,
      description: formData.description,
      isActive: formData.isActive,
      startOn: formData.startDate
        ? new Date(formData.startDate).toISOString()
        : null,
      endOn: formData.endDate ? new Date(formData.endDate).toISOString() : null,
      isCouponRequired: true, // always sent as true on both add and update
      couponCode: formData.couponCode,
      ruleToApply: formData.apply,
      discountAmount: Number(formData.discountAmount) || 0,
      maxDiscountAmount: Number(formData.maxDiscountAmount) || 0,
      discountStep: 0, // no form field for this yet — defaulted statically
      usageLimitPerCoupon: Number(formData.usageLimitPerCoupon) || 0,
      usageLimitPerCustomer: Number(formData.usageLimitPerCustomer) || 0,
      products, // [{ id, name, isPublished: true }]
    };

    onSubmit(payload);
  };

  return (
    <div className="w-full max-w-full overflow-x-hidden">
      <div className="mx-auto w-full max-w-3xl px-4 py-2">
        <div className="space-y-6 w-full min-w-0">
          <FormProvider {...methods}>
            {/* ── Top bar: title + Select Products button ── */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2
                className="text-base font-semibold"
                style={{ color: "var(--color-black)" }}
              >
                Offer Details
              </h2>

              <button
                type="button"
                onClick={() => setProductModalOpen(true)}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-sm text-sm font-semibold text-white shadow-md hover:shadow-lg hover:brightness-105 active:scale-[0.98] transition-all whitespace-nowrap w-full sm:w-auto shrink-0"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                <Plus size={16} />
                Select Products
              </button>
            </div>

            {selectedProducts.length > 0 && (
              <div className="flex flex-wrap gap-2 -mt-2 w-full min-w-0">
                {selectedProducts.map((p) => (
                  <span
                    key={p.id}
                    className="px-3 py-1 rounded-full text-xs font-medium break-words"
                    style={{
                      backgroundColor: "var(--color-muted)",
                      color: "var(--color-black)",
                      border: "1px solid var(--color-border)",
                    }}
                  >
                    {p.name}
                  </span>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full min-w-0">
              <div className="min-w-0 w-full">
                <FormNumberInput
                  name="name"
                  label="Name"
                  type="text"
                  required
                  errors={errors.name}
                />
              </div>
              <div className="min-w-0 w-full">
                <FormNumberInput
                  name="couponCode"
                  label="Coupon Code"
                  type="text"
                  required
                  errors={errors.couponCode}
                />
              </div>
            </div>

            <div className="w-full min-w-0">
              <FormTextArea
                name="description"
                label="Description"
                rows={3}
                errors={errors.description}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full min-w-0">
              <div className="min-w-0 w-full">
                <FormNumberInput
                  name="usageLimitPerCoupon"
                  label="Usage Limit Per Coupon"
                  type="number"
                  required
                  errors={errors.usageLimitPerCoupon}
                />
              </div>
              <div className="min-w-0 w-full">
                <FormNumberInput
                  name="usageLimitPerCustomer"
                  label="Usage Limit Per Customer"
                  type="number"
                  required
                  errors={errors.usageLimitPerCustomer}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full min-w-0">
              <div className="min-w-0 w-full">
                <FormDatePicker
                  control={control}
                  name="startDate"
                  label="Start"
                  required
                  error={errors.startDate?.message}
                />
              </div>
              <div className="min-w-0 w-full">
                <FormDatePicker
                  control={control}
                  name="endDate"
                  label="End"
                  required
                  error={errors.endDate?.message}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full min-w-0">
              <div className="min-w-0 w-full">
                <SingleSelectInput
                  name="apply"
                  label="Apply"
                  required
                  options={APPLY_OPTIONS}
                  error={errors.apply}
                />
              </div>
              <div className="min-w-0 w-full">
                <FormNumberInput
                  name="discountAmount"
                  label="Discount Amount"
                  type="price"
                  required
                  errors={errors.discountAmount}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full min-w-0">
              <div className="min-w-0 w-full">
                <FormNumberInput
                  name="maxDiscountAmount"
                  label="Max Discount Amount"
                  type="price"
                  required
                  errors={errors.maxDiscountAmount}
                />
              </div>
            </div>

            {/* ── Is Active Toggle ── */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setValue("isActive", !isActive)}
                className="disabled:opacity-50 transition-opacity"
                aria-label="Toggle offer status"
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
                Is Active{" "}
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

            <div className="w-full">
              <FormActions
                cancelLabel="Cancel"
                submitLabel={mode === "edit" ? "Update Offer" : "Save Offer"}
                onCancel={onClose}
                disabled={isSubmitting || isLoading}
                loading={isSubmitting || isLoading}
                onSubmit={handleSubmit(handleFormSubmit)}
              />
            </div>
          </FormProvider>
        </div>

        <ProductSelectionModal
          open={isProductModalOpen}
          onClose={() => setProductModalOpen(false)}
          products={availableProducts}
          selectedIds={selectedProductIds}
          onConfirm={(ids) => setValue("productIds", ids)}
        />
      </div>
    </div>
  );
}
