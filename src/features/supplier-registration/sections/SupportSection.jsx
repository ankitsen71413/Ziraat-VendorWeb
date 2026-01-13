import { useWatch } from "react-hook-form";

import ContentWrapper from "@/components/shared/ContentWrapper";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import FormInput from "@/components/shared/custom-inputs/FormInput";

export default function SupportSection({ control, errors }) {
  const fieldStaffAvailable = useWatch({
    control,
    name: "fieldStaffAvailable",
    defaultValue: "no",
  });

  return (
    <ContentWrapper topSpacing>
      <div className="mx-auto w-full max-w-5xl">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-10">
          <h2 className="text-xl font-semibold text-gray-900">
            Support & Infrastructure
          </h2>

          {/* ---------- Advisory & Staff ---------- */}
          <section>
            <h3 className="text-sm font-semibold text-gray-800 mb-4">
              Advisory & Field Support
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SingleSelectInput
                control={control}
                name="advisorySupport"
                modalLabel="Advisory Support"
                label="Agronomy Advisory Support"
                options={[
                  { value: "yes", label: "Yes" },
                  { value: "no", label: "No" },
                ]}
                error={errors?.advisorySupport}
              />

              <SingleSelectInput
                control={control}
                name="fieldStaffAvailable"
                label="Field Staff Available"
                modalLabel="Field Staff Availability"
                options={[
                  { value: "yes", label: "Yes" },
                  { value: "no", label: "No" },
                ]}
                error={errors?.fieldStaffAvailable}
              />

              {fieldStaffAvailable === "yes" && (
                <FormInput
                  control={control}
                  name="fieldStaffCount"
                  label="Number of Field Staff"
                  type="phone"
                  errors={errors?.fieldStaffCount?.message}
                />
              )}
            </div>
          </section>

          {/* ---------- Service & Delivery ---------- */}
          <section>
            <h3 className="text-sm font-semibold text-gray-800 mb-4">
              Service & Delivery
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormInput
                control={control}
                name="afterSalesService"
                label="After-Sales Service Policy"
                errors={errors?.afterSalesService?.message}
              />

              <FormInput
                control={control}
                name="deliveryRange"
                label="Preferred Delivery Area Range (Sq. KMs)"
                type="phone"
                errors={errors?.deliveryRange?.message}
              />
            </div>
          </section>

          {/* ---------- Infrastructure ---------- */}
          <section>
            <h3 className="text-sm font-semibold text-gray-800 mb-4">
              Infrastructure Availability
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SingleSelectInput
                control={control}
                name="computerAvailable"
                label="Computer / Laptop Facility"
                modalLabel="Computer/Laptop Facility"
                options={[
                  { value: "yes", label: "Yes" },
                  { value: "no", label: "No" },
                ]}
                error={errors?.computerAvailable}
              />

              <SingleSelectInput
                control={control}
                name="vehicleAvailable"
                label="Vehicle for Delivery / Two Wheeler"
                modalLabel="Vehicle Availability"
                options={[
                  { value: "yes", label: "Yes" },
                  { value: "no", label: "No" },
                ]}
                error={errors?.vehicleAvailable}
              />
            </div>
          </section>
        </div>
      </div>
    </ContentWrapper>
  );
}
