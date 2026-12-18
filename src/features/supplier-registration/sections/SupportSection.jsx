import { useWatch } from "react-hook-form";

import ContentWrapper from "@/components/shared/ContentWrapper";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import FormInput from "@/components/shared/custom-inputs/FormInput";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";

export default function SupportSection({ control, errors }) {
  const fieldStaffAvailable = useWatch({
    control,
    name: "fieldStaffAvailable",
    defaultValue: "no",
  });

  return (
    <div className="w-full rounded-2xl border border-[var(--color-gray)] bg-[var(--color-white)] shadow-sm p-6 sm:p-8 space-y-8">
      {/* ---------- Advisory & Staff ---------- */}
      <section>
        <div className="mb-6 border-b border-[var(--color-gray)] pb-4">
          <h3 className="text-lg  text-[var(--color-black)]">
            Advisory & Field Support
          </h3>
          <p className="mt-1 text-sm text-[var(--color-black)] opacity-60">
            Information regarding agronomy advice and on-ground staff.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SingleSelectInput
            control={control}
            name="advisorySupport"
            modalLabel="Advisory Support"
            label="Agronomy Advisory Support"
            options={[
              { value: "yes", label: "Yes, Available" },
              { value: "no", label: "No" },
            ]}
            error={errors?.advisorySupport}
          />

          <div className="space-y-4">
            <SingleSelectInput
              control={control}
              name="fieldStaffAvailable"
              label="Field Staff Available"
              modalLabel="Field Staff Availability"
              options={[
                { value: "yes", label: "Yes, Available" },
                { value: "no", label: "No" },
              ]}
              error={errors?.fieldStaffAvailable}
            />
          </div>
          {fieldStaffAvailable === "yes" && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-300">
              <FormPhoneInput
                name="fieldStaffCount"
                label="Number of Field Staff"
                type="pincode"
                errors={errors?.fieldStaffCount?.message}
                required
              />
              {/* <FormPhoneInput
                            name="village"
                            type="address"
                            label="Street Address / Village / Landmark"
                            placeholder="Main Market, Near Bus Stand"
                            errors={errors?.village?.message}
                            required
                          /> */}
            </div>
          )}
        </div>
      </section>

      {/* ---------- Service & Delivery ---------- */}
      <section>
        <div className="mb-6 border-b border-[var(--color-gray)] pb-4 pt-4">
          <h3 className="text-lg  text-[var(--color-black)]">
            Service & Delivery
          </h3>
          <p className="mt-1 text-sm text-[var(--color-black)] opacity-60">
            Define your after-sales policies and delivery capabilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormPhoneInput
            name="afterSalesService"
            label="After-Sales Service Policy (in days)"
            errors={errors?.afterSalesService?.message}
            required={true}
            type="pincode"
          />

          {/* <FormPhoneInput
            name="deliveryRange"
            label="Delivery Range (Sq. KMs)"
            type="pincode"
            errors={errors?.deliveryRange?.message}
            required={true}
          /> */}
        </div>
      </section>

      {/* ---------- Infrastructure ---------- */}
      <section>
        <div className="mb-6 border-b border-[var(--color-gray)] pb-4 pt-4">
          <h3 className="text-lg  text-[var(--color-black)]">
            Infrastructure Availability
          </h3>
          <p className="mt-1 text-sm text-[var(--color-black)] opacity-60">
            Assets available for business operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SingleSelectInput
            control={control}
            name="computerAvailable"
            label="Computer / Laptop Facility"
            modalLabel="Computer/Laptop Facility"
            options={[
              { value: "yes", label: "Yes, Available" },
              { value: "no", label: "No" },
            ]}
            error={errors?.computerAvailable}
          />

          <SingleSelectInput
            control={control}
            name="vehicleAvailable"
            label="Vehicle for Delivery"
            modalLabel="Vehicle Availability"
            options={[
              { value: "yes", label: "Yes, Available" },
              { value: "no", label: "No" },
            ]}
            error={errors?.vehicleAvailable}
          />
        </div>
      </section>
    </div>
  );
}
