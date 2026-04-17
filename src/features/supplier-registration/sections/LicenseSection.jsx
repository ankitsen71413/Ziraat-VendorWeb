import { FileText } from "lucide-react";
import { useLocation } from "react-router-dom";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import LicenseItem from "./LicenceItem";

export default function LicenseSection({ errors }) {

  const location = useLocation();

  const isSubsequentAdd =
    location.state?.isSubsequentAdd;

  const editType =
    location.state?.editType;

  const showIdentityFields =
    editType === "identity" ||
    !isSubsequentAdd;

  const showLicenseSection =
    editType !== "identity";

  return (

    <section className="w-full space-y-6 md:space-y-10">

      {/* HEADER */}

      <div className="flex flex-col sm:flex-row items-center gap-4">

        <div className="p-3 rounded-xl bg-[var(--color-muted)] shrink-0">

          <FileText className="h-6 w-6 text-[var(--color-primary)]" />

        </div>

        <div className="space-y-1">

          <h2 className="text-lg md:text-xl font-semibold">

            {editType === "identity"

              ? "Edit GST & PAN"

              : isSubsequentAdd

              ? "Add New Licence"

              : "Legal Documents"}

          </h2>

        </div>

      </div>


      {/* GST / PAN */}

      {showIdentityFields && (

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">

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

      )}


      {/* LICENSE */}

      {showLicenseSection && (

        <div className="rounded-2xl border p-4 md:p-6 space-y-6 bg-white shadow-sm">

          <h3 className="font-semibold text-md md:text-lg border-b pb-3">

            Licence Details

          </h3>

          <LicenseItem
            index={0}
            errors={errors}
          />

        </div>

      )}

    </section>

  );

}