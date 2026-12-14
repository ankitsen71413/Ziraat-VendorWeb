import { useEffect, useState } from "react";
import { Loader2, MapPin, Navigation, Truck, Wrench, X } from "lucide-react";
import { validateRadius } from "../utils/coverageUtils";

export default function CoverageConfigModal({
  isOpen,
  mode = "create",
  locationLabel,
  initialProductRadius,
  initialServiceRadius,
  isGeocoding = false,
  isSubmitting = false,
  onChangeLocationOnMap,
  onCancel,
  onApply,
}) {
  const [productRadius, setProductRadius] = useState("");
  const [serviceRadius, setServiceRadius] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setProductRadius(
        initialProductRadius && Number(initialProductRadius) > 0
          ? String(initialProductRadius)
          : ""
      );
      setServiceRadius(
        initialServiceRadius && Number(initialServiceRadius) > 0
          ? String(initialServiceRadius)
          : ""
      );
      setErrors({});
    }
  }, [isOpen, initialProductRadius, initialServiceRadius]);

  if (!isOpen) return null;

  const productVal = Number(productRadius);
  const serviceVal = Number(serviceRadius);
  const displayProductKm =
    Number.isFinite(productVal) && productVal > 0 ? productVal : "X";
  const displayServiceKm =
    Number.isFinite(serviceVal) && serviceVal > 0 ? serviceVal : "Y";
  const displayLocation = locationLabel || "the selected location";

  const handleSubmit = (e) => {
    e.preventDefault();
    const productCheck = validateRadius(
      productRadius,
      "Product Delivery Radius"
    );
    const serviceCheck = validateRadius(
      serviceRadius,
      "Service Coverage Radius"
    );

    const nextErrors = {};
    if (!productCheck.valid) nextErrors.productRadius = productCheck.error;
    if (!serviceCheck.valid) nextErrors.serviceRadius = serviceCheck.error;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onApply({
      productDeliveryRadiusKm: productCheck.numericValue,
      serviceCoverageRadiusKm: serviceCheck.numericValue,
    });
  };

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 p-4"
      onClick={isSubmitting ? undefined : onCancel}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white shadow-xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base md:text-lg font-bold text-slate-900">
                {mode === "edit"
                  ? "Edit Coverage Point"
                  : "Add Coverage Point"}
              </h3>
              <p className="text-xs text-slate-500">
                {isGeocoding ? "Resolving address..." : displayLocation}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer disabled:opacity-50"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Selected Location Box */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 flex items-start justify-between gap-3">
            <div className="space-y-0.5 min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Selected Location
              </p>
              <p className="text-sm font-medium text-slate-800 break-words">
                {isGeocoding ? "Resolving address..." : displayLocation}
              </p>
            </div>
            {mode === "edit" && onChangeLocationOnMap && (
              <button
                type="button"
                onClick={onChangeLocationOnMap}
                disabled={isSubmitting}
                className="inline-flex items-center gap-1.5 shrink-0 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <Navigation className="w-3.5 h-3.5 text-emerald-600" />
                <span>Move on Map</span>
              </button>
            )}
          </div>

          <div>
            <label
              htmlFor="product-delivery-radius"
              className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-1.5"
            >
              <Truck className="w-4 h-4 text-blue-600" />
              <span>Product Delivery Radius (Kilometres)</span>
            </label>
            <div className="relative">
              <input
                id="product-delivery-radius"
                type="number"
                step="any"
                min="0.01"
                placeholder="e.g. 25"
                value={productRadius}
                onChange={(e) => {
                  setProductRadius(e.target.value);
                  if (errors.productRadius) {
                    setErrors((prev) => ({ ...prev, productRadius: undefined }));
                  }
                }}
                className={`w-full rounded-xl border px-3.5 py-2.5 pr-12 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                  errors.productRadius
                    ? "border-red-400 focus:ring-red-200"
                    : "border-slate-300 focus:border-blue-500 focus:ring-blue-100"
                }`}
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500">
                km
              </span>
            </div>
            {errors.productRadius && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.productRadius}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="service-coverage-radius"
              className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-1.5"
            >
              <Wrench className="w-4 h-4 text-emerald-600" />
              <span>Service Coverage Radius (Kilometres)</span>
            </label>
            <div className="relative">
              <input
                id="service-coverage-radius"
                type="number"
                step="any"
                min="0.01"
                placeholder="e.g. 40"
                value={serviceRadius}
                onChange={(e) => {
                  setServiceRadius(e.target.value);
                  if (errors.serviceRadius) {
                    setErrors((prev) => ({ ...prev, serviceRadius: undefined }));
                  }
                }}
                className={`w-full rounded-xl border px-3.5 py-2.5 pr-12 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                  errors.serviceRadius
                    ? "border-red-400 focus:ring-red-200"
                    : "border-slate-300 focus:border-emerald-500 focus:ring-emerald-100"
                }`}
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500">
                km
              </span>
            </div>
            {errors.serviceRadius && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.serviceRadius}
              </p>
            )}
          </div>

          {/* Dynamic Coverage Preview */}
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Coverage Preview
            </p>
            <div className="flex items-start gap-2 text-sm text-slate-700">
              <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-blue-600 shrink-0" />
              <span>
                Product delivery available within{" "}
                <strong className="text-slate-900">{displayProductKm} km</strong>{" "}
                of {displayLocation}.
              </span>
            </div>
            <div className="flex items-start gap-2 text-sm text-slate-700">
              <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-emerald-600 shrink-0" />
              <span>
                Services available within{" "}
                <strong className="text-slate-900">{displayServiceKm} km</strong>{" "}
                of {displayLocation}.
              </span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              disabled={isSubmitting}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || isGeocoding}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-sm font-semibold text-white transition-colors cursor-pointer shadow-sm disabled:opacity-50"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{isSubmitting ? "Saving..." : "Apply"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
