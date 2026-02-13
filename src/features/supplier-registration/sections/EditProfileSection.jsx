import FormLayout from "@/components/shared/FormLayout";
import FormInput from "@/components/shared/custom-inputs/FormInput";
import { User } from "lucide-react";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";

export default function EditProfileSection({ errors }) {
  return (
    <div
      className="
  
    rounded-2xl
    overflow-hidden

    border-0 shadow-none
    md:border md:border-[var(--color-gray)]
    md:shadow-sm
  "
    >
      <div className="p-0 md:p-6 lg:p-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-8">
          <div className="p-3 bg-[var(--color-secondary)] bg-opacity-10 rounded-xl w-fit">
            <User className="h-6 w-6 text-[var(--color-white)]" />
          </div>
          <div>
            <h3 className="text-lg  text-[var(--color-black)]">
              Personal Information
            </h3>
            <p className="text-sm text-[var(--color-black)] opacity-60 mt-1">
              Please ensure your name and contact details are accurate as they
              appear on your invoices.
            </p>
          </div>
        </div>

        {/* Inputs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
          {/* Full Name - Spans full width on mobile, half on desktop */}
          <div className="col-span-1 md:col-span-2">
            <FormPhoneInput
              name="fullName"
              label="Full Name"
              placeholder="e.g. John Doe"
              errors={errors.fullName?.message}
            />
          </div>

          <FormPhoneInput
            name="email"
            label="Email Address"
            // placeholder="john@example.com"
            type="email"
            errors={errors.email?.message}
          />
          <div className=" pb-1">
            <FormPhoneInput
              name="age"
              label="Age"
              type="age"
              placeholder="Enter age (18–120)"
              errors={errors.age?.message}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
