import { X } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { useEffect } from "react";
import FormNumberInput from "@/components/shared/custom-inputs/FormPhoneInput";

const EditCustomerModal = ({
  showEdit,
  setShowEdit,
  form,
  handleChange,
  handleSave,
}) => {
  const { setValue, getValues } = useFormContext();

  // ✅ FIX: move inside useEffect
  useEffect(() => {
    if (showEdit) {
      setValue("name", form.name);
      setValue("email", form.email);
      setValue("mobile", form.mobile);
      setValue("credit", form.credit);
      setValue("startDate", form.startDate);
      setValue("endDate", form.endDate);
    }
  }, [showEdit, form, setValue]);

  if (!showEdit) return null;

  const handleSubmit = () => {
    const mobile = getValues("mobile");

    handleChange({
      target: { name: "mobile", value: mobile },
    });

    handleSave();
    setShowEdit(false);
  };

  return (
    <div className="fixed inset-0 bg-[var(--color-overlay)] flex items-center justify-center z-50 px-3">

      <div className="bg-[var(--color-white)] w-full max-w-[500px] rounded-xl p-4 sm:p-6 relative border border-[var(--color-border)]">

        {/* Close */}
        <button
          onClick={() => setShowEdit(false)}
          className="absolute right-3 top-3 text-[var(--color-muted-text)] hover:text-[var(--color-black)] transition"
        >
          <X size={18} />
        </button>

        {/* Title */}
        <h3 className="text-base sm:text-lg font-semibold mb-4 text-[var(--color-black)]">
          Edit Customer Details
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">

      
          <FormNumberInput
            type="name"
            name="name"
            label="Name"
            required
          />

          
          <FormNumberInput
            type="email"
            name="email"
            label="Email"
            required
          />

          {/* MOBILE */}
          <FormNumberInput
            name="mobile"
            label="Mobile"
            type="phone"
            required
          />

          {/* CREDIT */}
          <FormNumberInput
            type="number"
            name="credit"
            label="Credit"
            required
          />

    
          <div>
            <label className="text-xs sm:text-sm text-black">
              Start Date
            </label>
            <input
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
              className="w-full border border-[var(--color-border)] rounded-lg p-2 mt-1 text-sm"
            />
          </div>

          <div>
            <label className="text-xs sm:text-sm text-black">
              End Date
            </label>
            <input
              type="date"
              name="endDate"
              value={form.endDate}
              onChange={handleChange}
              className="w-full border border-[var(--color-border)] rounded-lg p-2 mt-1 text-sm"
            />
          </div>

        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-2 sm:gap-3 mt-4">

          <button
            onClick={() => setShowEdit(false)}
            className="px-3 py-1.5 border border-[var(--color-border)] rounded-lg text-sm"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="bg-[var(--color-primary)] text-white px-3 py-1.5 rounded-lg text-sm"
          >
            Save
          </button>

        </div>

      </div>

    </div>
  );
};

export default EditCustomerModal;