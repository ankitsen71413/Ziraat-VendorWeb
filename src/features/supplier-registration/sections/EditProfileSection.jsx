import FormLayout from "@/components/shared/FormLayout";
import FormInput from "@/components/shared/custom-inputs/FormInput";
import { User } from "lucide-react";


export default function EditProfileSection({ errors }) {

  const iconStyle = { color: "var(--color-secondary)", fontSize: 20 };

 return (
    <div className="bg-[var(--color-white)] rounded-2xl border border-[var(--color-gray)] shadow-sm overflow-hidden">
      
      <div className="p-6 sm:p-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-8">
          <div className="p-3 bg-[var(--color-secondary)] bg-opacity-10 rounded-xl w-fit">
            <User className="h-6 w-6 text-[var(--color-white)]" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[var(--color-black)]">
              Personal Information
            </h3>
            <p className="text-sm text-[var(--color-black)] opacity-60 mt-1">
              Please ensure your name and contact details are accurate as they appear on your invoices.
            </p>
          </div>
        </div>

        {/* Inputs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
          
          {/* Full Name - Spans full width on mobile, half on desktop */}
          <div className="col-span-1 md:col-span-2">
            <FormInput
              name="fullName"
              label="Full Name"
              placeholder="e.g. John Doe"
              errors={errors.fullName?.message}
            />
          </div>

          <FormInput
            name="email"
            label="Email Address"
            placeholder="john@example.com"
            type="email"
            errors={errors.email?.message}
          />

          <FormInput
            name="age"
            label="Age"
            placeholder="e.g. 35"
            type="number"
            errors={errors.age?.message}
          />
           
           {/* If you add 'phone' back to the form, place it here */}
           {/* <FormInput
            name="phone"
            label="Phone Number"
            type="phone"
            errors={errors.phone?.message}
          /> */}

        </div>
      </div>
    </div>
  );
}
