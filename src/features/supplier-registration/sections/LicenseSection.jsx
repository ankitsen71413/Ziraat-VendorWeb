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
      append({
        type: "",
        number: "",
        file: "",
      });
    }
  }, [fields, append]);

  useEffect(() => {
    if (!startDate || !expiryDate) return;
    if (new Date(startDate) > new Date(expiryDate)) {
      setValue("licenseExpiryDate", "", { shouldValidate: true });
    }
  }, [startDate, expiryDate, setValue]);

  return (
    <section className="w-full rounded-2xl bg-white border px-4 py-6">
      {/* Header */}
      <div className="mb-6 border-b pb-4 flex gap-4 items-start">
        <div className="p-3 bg-green-100 rounded-xl">
          <FileText className="h-6 w-6 text-green-600" />
        </div>
        <div>
          <h2 className="text-lg font-semibold">Legal Documents</h2>
          <p className="text-sm text-gray-500">
            Ensure all details match official records.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-5 mb-8">
        <div className="col-span-1">
          <FormPhoneInput
            name="gstNumber"
            label="GST Number"
            type="gst"
            errors={errors?.gstNumber?.message}
            required
          />
        </div>

        <div className="col-span-1">
          <FormPhoneInput
            name="panNumber"
            label="PAN Number"
            type="pan"
            required
            errors={errors?.panNumber?.message}
          />
        </div>
      </div>

      <div className="space-y-6">
        {fields.map((item, index) => (
          <LicenseItem
            key={item.id}
            index={index}
            remove={remove}
            total={fields.length}
            errors={errors}
          />
        ))}

        <button
          type="button"
          onClick={() =>
            append({
              type: "",
              number: "",
              file: "",
            })
          }
          className="px-5 py-2 bg-green-600 text-white rounded-lg text-sm"
        >
          + Add Licence
        </button>
      </div>
    </section>
  );
}
