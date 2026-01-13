import { useEffect } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";

import ContentWrapper from "@/components/shared/ContentWrapper";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import FormInput from "@/components/shared/custom-inputs/FormInput";

export default function FinancialPaymentSection({ control, errors }) {
  const sellingViaZiraat = useWatch({
    control,
    name: "sellingViaZiraat",
    defaultValue: false,
  });

  const { setValue } = useFormContext();

  useEffect(() => {
    if (!sellingViaZiraat) {
      setValue("bankDetails", undefined, { shouldValidate: true });
    }
  }, [sellingViaZiraat, setValue]);

  return (
    <ContentWrapper topSpacing>
      <div className="mx-auto w-full max-w-5xl">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-10">
          <h2 className="text-xl font-semibold text-gray-900">
            Financial & Payment Details
          </h2>

          {/* ---------- Payment Options ---------- */}
          <section>
            <h3 className="text-sm font-semibold text-gray-800 mb-4">
              Payment Options
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SingleSelectInput
                control={control}
                name="upiAvailable"
                modalLabel="Digital Payment"
                label="UPI / Digital Payment Options"
                options={[
                  { value: "yes", label: "Yes" },
                  { value: "no", label: "No" },
                ]}
                error={errors?.upiAvailable}
              />

              <SingleSelectInput
                control={control}
                name="creditFacility"
                modalLabel="Credit Facility to Farmers"
                label="Credit Facility to Farmers"
                options={[
                  { value: "yes", label: "Yes" },
                  { value: "no", label: "No" },
                ]}
                error={errors?.creditFacility}
              />
            </div>
          </section>

          {/* ---------- ZIRAAT Marketplace ---------- */}
          <section>
            <h3 className="text-sm font-semibold text-gray-800 mb-4">
              ZIRAAT Marketplace
            </h3>

            <div className="rounded-lg border border-gray-200 p-5 space-y-4">
              <Controller
                control={control}
                name="sellingViaZiraat"
                defaultValue={false}
                render={({ field: { value, onChange } }) => (
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={() => onChange(!value)}
                      className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm font-medium text-gray-800">
                      Sell at ZIRAAT Marketplace
                    </span>
                  </label>
                )}
              />

              <p className="text-xs text-gray-600">
                If you choose to sell via ZIRAAT, please provide your bank
                details for payout processing.
              </p>

              {sellingViaZiraat && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  <FormInput
                    control={control}
                    name="bankDetails.accountHolder"
                    label="Account Holder Name"
                    errors={errors?.bankDetails?.accountHolder}
                  />

                  <FormInput
                    control={control}
                    name="bankDetails.accountNumber"
                    label="Account Number"
                    type="phone"
                    errors={errors?.bankDetails?.accountNumber}
                  />

                  <FormInput
                    control={control}
                    name="bankDetails.ifsc"
                    label="IFSC Code"
                    errors={errors?.bankDetails?.ifsc}
                  />

                  <FormInput
                    control={control}
                    name="bankDetails.bankName"
                    label="Bank Name"
                    errors={errors?.bankDetails?.bankName}
                  />

                  <FormInput
                    control={control}
                    name="bankDetails.branchName"
                    label="Branch Name"
                    errors={errors?.bankDetails?.branchName}
                  />
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </ContentWrapper>
  );
}
