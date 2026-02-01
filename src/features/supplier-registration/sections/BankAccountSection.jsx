import { Landmark, CreditCard, MapPin } from "lucide-react";
import FormInput from "@/components/shared/custom-inputs/FormInput";

export default function BankAccountSection({ control, errors }) {
  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2.5 bg-[var(--color-secondary)] bg-opacity-10 rounded-lg">
          <Landmark className="h-5 w-5 text-[var(--color-white)]" />
        </div>
        <div>
          <h3 className="text-base font-bold text-[var(--color-black)]">
            Bank Details
          </h3>
          <p className="text-xs text-[var(--color-black)] opacity-60">
            Please ensure the IFSC code and Account Number are correct.
          </p>
        </div>
      </div>

      {/* Inputs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        
        <div className="col-span-1 md:col-span-2">
          <FormInput
            name="accountHolderName" // Matches Schema
            label="Account Holder Name"
            placeholder="e.g. John Doe"
            errors={errors?.accountHolderName?.message}
          />
        </div>

        <FormInput
          name="accountNumber" // Matches Schema
          label="Account Number"
          placeholder="e.g. 1234567890"
          errors={errors?.accountNumber?.message}
          icon={<CreditCard size={18} />}
        />

         <FormInput
  name="confirmAccountNumber"
  label="Confirm Account Number"
  placeholder="e.g. 1234567890"
  errors={errors?.confirmAccountNumber?.message}
  icon={<CreditCard size={18} />}
/>

        <FormInput
          name="ifscCode" // Matches Schema
          label="IFSC Code"
          placeholder="e.g. SBIN0001234"
          errors={errors?.ifscCode?.message}
        />

        <FormInput
          name="bankName" // Matches Schema
          label="Bank Name"
          placeholder="e.g. State Bank of India"
          errors={errors?.bankName?.message}
          icon={<Landmark size={18} />}
        />

        <FormInput
          name="branchName" // Matches Schema
          label="Branch Name"
          placeholder="e.g. Main Street Branch"
          errors={errors?.branchName?.message}
          icon={<MapPin size={18} />}
        />
        
      </div>
    </div>
  );
}