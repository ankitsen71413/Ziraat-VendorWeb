import { Landmark, CreditCard, MapPin } from "lucide-react";
import FormInput from "@/components/shared/custom-inputs/FormInput";
import { BANKS } from "../Data/Banks";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import SingleSelectDropdown from "@/components/shared/form/inputs/SearchableDropdown";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";

export default function BankAccountSection({ control, errors, data }) {
  return (
    <div
      className="
      bg-[var(--color-white)]
      rounded-2xl
      overflow-hidden
      border-0 shadow-none
      md:border md:border-[var(--color-gray)]
      md:shadow-sm
    pb-1
    "
    >
      {/* ---------------- Bank Info Section ---------------- */}
      <div className="md:px-6 md:py-6 lg:px-10 lg:py-10">
        <div className="flex flex-row items-start gap-4 mb-6">
          <div className="p-2.5 md:p-3 bg-[var(--color-secondary)] bg-opacity-10 rounded-xl w-fit">
            <Landmark className="h-4 w-4 md:h-6 md:w-6 text-[var(--color-white)]" />
          </div>

          <div>
            <h3 className="text-base md:text-lg  text-[var(--color-black)]">
              {data ? "Update Your Bank Details" : "Add Your Bank Details"}
            </h3>
            <p className="text-xs md:text-sm text-[var(--color-black)] mt-1 leading-snug md:leading-normal">
              Please ensure the IFSC code and account number are accurate. These
              details will be used for transactions.
            </p>
          </div>
        </div>

        {/* Inputs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
          <FormPhoneInput
            name="accountHolderName"
            label="Account Holder Name"
            placeholder="e.g. John Doe"
            errors={errors?.accountHolderName?.message}
            required
            type="name"
          />
          <SingleSelectInput
            name="bankName"
            label="Bank Name"
            modalLabel="Select Bank"
            searchable
            options={BANKS.map((bank) => ({
              label: bank,
              value: bank,
            }))}
            error={errors?.bank}
          />

          <FormPhoneInput
            name="accountNumber"
            label="Account Number"
            placeholder="e.g. 1234567890"
            errors={errors?.accountNumber?.message}
            icon={<CreditCard size={16} />}
            required={true}
            type="bankaccount"
          />

          <FormPhoneInput
            name="confirmAccountNumber"
            label="Confirm Account Number"
            placeholder="e.g. 1234567890"
            errors={errors?.confirmAccountNumber?.message}
            icon={<CreditCard size={16} />}
            required={true}
            type="bankaccount"
          />

          <FormPhoneInput
            name="ifscCode"
            label="IFSC Code"
            placeholder="e.g. SBIN0001234"
            errors={errors?.ifscCode?.message}
            required={true}
            type="ifsc"
          />

          <FormPhoneInput
            name="branchName"
            label="Branch Name"
            placeholder="e.g. Main Street Branch"
            errors={errors?.branchName?.message}
            icon={<MapPin size={16} />}
            required={true}
            type="branchname"
          />
        </div>
      </div>
    </div>
  );
}
