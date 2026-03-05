import { useFormContext, useFieldArray, useWatch } from "react-hook-form";
import { FileText } from "lucide-react";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import { useEffect } from "react";
import LicenseItem from "./LicenceItem";

export default function LicenseSection({ errors }) {
  const { control, setValue } = useFormContext();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "licenses",
  });

  const startDate = useWatch({ control, name: "licenseStartDate" });
  const expiryDate = useWatch({ control, name: "licenseExpiryDate" });
  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    if (fields.length === 0) {
      append({ type: "", number: "", file: "" });
    }
  }, [fields, append]);

  useEffect(() => {
    if (!startDate || !expiryDate) return;
    if (new Date(startDate) > new Date(expiryDate)) {
      setValue("licenseExpiryDate", "", { shouldValidate: true });
    }
  }, [startDate, expiryDate, setValue]);

  return (
    <section className="w-full bg-[var(--color-white)] space-y-10">
      {/* ================= HEADER ================= */}
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl bg-[var(--color-muted)]">
          <FileText className="h-6 w-6 text-[var(--color-primary)]" />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[var(--color-black)]">
            Legal Documents
          </h2>
          <p className="text-sm text-[var(--color-muted-text)]">
            Ensure all details match official records.
          </p>
        </div>
      </div>

      {/* ================= GST & PAN ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormPhoneInput
          name="gstNumber"
          label="GST Number"
          type="gst"
          required
          errors={errors?.gstNumber?.message}
        />

        <FormPhoneInput
          name="panNumber"
          label="PAN Number"
          type="pan"
          required
          errors={errors?.panNumber?.message}
        />
      </div>

      {/* ================= LICENCE SECTION ================= */}
      <div className="md:rounded-2xl md:border md:border-[var(--color-border)] md:p-6">
        {/* Section Header */}
        <div className="mb-6">
          <h3 className="text-base font-semibold text-[var(--color-black)]">
            Licences
          </h3>
          <p className="text-sm text-[var(--color-muted-text)]">
            Add and manage your legal licences.
          </p>
        </div>

        <div>
          {fields.map((item, index) => (
            <div key={item.id}>
              <LicenseItem
                index={index}
                remove={remove}
                total={fields.length}
                errors={errors}
                startDate={startDate}
                expiryDate={expiryDate}
                today={today}
              />

              {/* Divider (only between items) */}
              {index !== fields.length - 1 && (
                <hr className="my-8 border-[var(--color-border)]" />
              )}
            </div>
          ))}
        </div>

        {/* Add Button */}
        <div className="flex justify-start md:justify-end mt-6">
          <button
            type="button"
            onClick={() => append({ type: "", number: "", file: "" })}
            className="px-4 py-2 rounded-lg text-sm font-medium
                   border border-[var(--color-primary)]
                   text-[var(--color-primary)]
"
          >
            + Add Licence
          </button>
        </div>
      </div>
    </section>
  );
}
