import { useFormContext, useFieldArray, useWatch } from "react-hook-form";
import { FileText, Plus } from "lucide-react";

import LicenseItem from "./LicenceItem";
import LicenseTable from "./LicenseTable";
import { licenceOptions } from "../constants/constants";

export default function LicenseSection({ errors }) {
  const { control, setValue } = useFormContext();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "licenses",
  });

  const licenseForm = useWatch({
    control,
    name: "licenseForm",
  });

  const isFormValid =
    licenseForm?.type &&
    licenseForm?.number &&
    licenseForm?.licenseStartDate &&
    licenseForm?.licenseExpiryDate;

  const addLicense = () => {
    if (!isFormValid) return;

    append(licenseForm);

    setValue("licenseForm", {
      type: "",
      number: "",
      licenseStartDate: "",
      licenseExpiryDate: "",
      file: "",
    });
  };

  const getLabel = (value) =>
    licenceOptions.find((l) => l.value === value)?.label || value;

  return (
    <div className="space-y-8">

      <section className="w-full bg-[var(--color-white)] space-y-6">

        {/* HEADER + BUTTON */}
        <div className="flex items-center justify-between flex-wrap gap-4">

          <div className="flex items-start gap-4">

            <div className="flex items-center justify-center h-11 w-11 rounded-xl">
              <FileText className="h-5 w-5 text-[var(--color-primary)]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-[var(--color-black)]">
                Legal Documents
              </h2>

              <p className="text-sm text-[var(--color-muted-text)]">
                Add licences and manage them below.
              </p>
            </div>

          </div>

          {/* ADD BUTTON */}
        <button
  type="button"
  onClick={addLicense}
  disabled={!isFormValid}
  className="
    inline-flex items-center gap-2
    px-4 py-2.5
    rounded-lg
    bg-[var(--color-primary)]
    text-[var(--color-white)]
    text-sm font-medium
    transition
    shadow-sm
    hover:opacity-90
    disabled:opacity-50
    disabled:cursor-not-allowed
  "
>
  <Plus size={16} />
  Add To Table
</button>

        </div>

        {/* FORM */}
        <div className="border border-gray-100 rounded-xl p-4 sm:p-5 b">
          <LicenseItem errors={errors} />
        </div>

      </section>

      {/* TABLE */}
      {fields.length > 0 && (
        <div className="border border-[var(--color-gray)] rounded-2xl overflow-hidden ">
          
         

          <LicenseTable
            licenses={fields}
            remove={remove}
            getLabel={getLabel}
          />

        </div>
      )}

    </div>
  );
}