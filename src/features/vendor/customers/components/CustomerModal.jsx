// CustomerModal.jsx

import { Phone, Search, User, User2Icon } from "lucide-react";
import { useFormContext } from "react-hook-form";
import FormNumberInput from "@/components/shared/custom-inputs/FormPhoneInput";
import Modal from "@/components/shared/Modal";
import People from "@mui/icons-material/People";

const CustomerModal = ({
  showForm,
  setShowForm,
  errors,
  handleSearch,
  isSearchingCustomer,
  showCustomerPopup,
  setShowCustomerPopup,
  customer,
  giveCredit,
  setGiveCredit,
  handleSave,
  isAddingCustomer,
  onCancel,
}) => {
  const { getValues } = useFormContext();

  return (
    <>
      {/* SEARCH MODAL */}
  
<Modal
  open={showForm}
  onClose={() => setShowForm(false)}
  maxWidth="max-w-md"
  title={
    <div className="flex items-center gap-2">
      <User
        size={22}
        strokeWidth={2.5}
        className="text-[var(--color-secondary)]"
      />
      <span>Search Customers</span>
    </div>
  }
>
    <div className="flex items-center gap-3">
    

    
    </div>
  
  <div className="max-w-md mx-auto">
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-muted)] p-4">
      

      <FormNumberInput
        name="mobile"
        label="Enter Mobile Number"
        type="phone"
        errors={errors?.mobile}
        required
      />
    </div>

    <button
      onClick={handleSearch}
      disabled={isSearchingCustomer}
      className="
        mt-4 w-full h-11
        rounded-xl
        bg-[var(--color-primary)]
        text-white
        text-sm font-semibold
        flex items-center justify-center gap-2
        hover:opacity-90
        transition-all
        shadow-sm hover:shadow-md
        disabled:opacity-60
      "
    >
      <Search size={16} />

      {isSearchingCustomer ? "Searching..." : "Search Customer"}
    </button>
  </div>
</Modal>

      {/* CUSTOMER DETAILS MODAL */}
     <Modal
  open={showCustomerPopup}
  onClose={onCancel}
  title={
    <div className="flex items-center gap-3">
      <div
        className="
          w-12 h-12 rounded-2xl
          bg-[var(--color-secondary)]
          text-white
          flex items-center justify-center
          shadow-sm
          shrink-0
        "
      >
        <User2Icon size={22} strokeWidth={2.2} />
      </div>

      <div>
        <h3 className="text-[18px] font-semibold text-[var(--color-black)]">
          Customer Details
        </h3>

        <p className="text-[12px] text-[var(--color-muted-text)]">
          View and manage customer information
        </p>
      </div>
    </div>
  }
  footer={
    <div className="flex justify-end gap-3">
      <button
        onClick={onCancel}
        className="
          h-11 px-5 rounded-xl
          border border-[var(--color-border)]
          text-[var(--color-black)]
          hover:bg-[var(--color-muted)]
          transition-all font-medium
        "
      >
        Cancel
      </button>

      <button
        onClick={handleSave}
        disabled={isAddingCustomer}
        className="
          h-11 px-6 rounded-xl
          bg-[var(--color-secondary)]
          text-white
          hover:opacity-90
          shadow-sm hover:shadow-md
          transition-all font-medium
        "
      >
        {isAddingCustomer ? "Saving..." : "Save Changes"}
      </button>
    </div>
  }
>
        {/* Header */}
        {/* <div className="flex items-center gap-3 pb-5 border-b border-[var(--color-border)]">
          <div
            className="
              w-12 h-12 rounded-2xl
              bg-[var(--color-secondary)]
              text-white
              flex items-center justify-center
              shadow-sm
            "
          >
            <User2Icon size={22} strokeWidth={2.2} />
          </div>

          <div>
            <h3 className="text-[20px] font-bold text-[var(--color-black)]">
              Customer Details

            </h3>
            <p className="text-[13px] text-[var(--color-muted-text)] mt-1">
              View and manage customer information
            </p>
          </div>
        </div> */}

        {/* Body */}
        <div className="pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "Customer ID", value: customer?.customerId },
              { label: "Name", value: customer?.name },
              { label: "Email", value: customer?.email },
              { label: "Mobile", value: customer?.phoneNumber },
              {
                label: "Start Date",
                value: new Date(Date.now()).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                }),
              },
            ].map((item, index) => (
              <div
                key={index}
                className="
                  rounded-2xl
                  border border-[var(--color-border)]
                  bg-[var(--color-muted)]
                  p-4
                "
              >
                <label className="text-[11px] uppercase tracking-wide font-semibold text-[var(--color-muted-text)]">
                  {item.label}
                </label>
                <p className="text-[14px] font-semibold text-[var(--color-black)] mt-2 break-words">
                  {item.value || "—"}
                </p>
              </div>
            ))}

            {/* Allow Credit */}
            <div className="sm:col-span-2 rounded-2xl border border-[var(--color-border)] p-4">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h4 className="text-[14px] font-semibold text-[var(--color-black)]">
                    Allow Credit
                  </h4>
                  <p className="text-[12px] text-[var(--color-muted-text)] mt-1">
                    Enable customer credit access
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  {["yes", "no"].map((value) => (
                    <label
                      key={value}
                      className={`
                        flex items-center gap-2
                        px-4 py-2 rounded-xl
                        border cursor-pointer transition
                        ${giveCredit === value
                          ? "border-[var(--color-secondary)] bg-[var(--color-muted)]"
                          : "border-[var(--color-border)]"
                        }
                      `}
                    >
                      <input
                        type="radio"
                        checked={giveCredit === value}
                        onChange={() => setGiveCredit(value)}
                        className="accent-[var(--color-secondary)]"
                      />
                      <span className="text-sm font-medium capitalize">
                        {value}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* ✅ FormNumberInput writes to form — getValues("maxCreditAmount") works */}
              {giveCredit === "yes" && (
                <div className="mt-4">
                  <FormNumberInput
                    name="maxCreditAmount"
                    label="Maximum Credit Amount"
                    type="number"
                    placeholder="Enter credit amount"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          {/* <div className="flex justify-end gap-3 pt-6">
            <button
              onClick={onCancel}
              className="
                h-11 px-5 rounded-xl
                border border-[var(--color-border)]
                text-[var(--color-black)]
                hover:bg-[var(--color-muted)]
                transition-all font-medium
              "
            >
              Cancel
            </button>

            <button
              onClick={handleSave}
              disabled={isAddingCustomer}
              className="
                h-11 px-6 rounded-xl
                bg-[var(--color-secondary)]
                text-white
                hover:opacity-90
                shadow-sm hover:shadow-md
                transition-all font-medium
              "
            >
              {isAddingCustomer ? "Saving..." : "Save Changes"}
            </button>
          </div> */}
        </div>
      </Modal >
    </>
  );
};

export default CustomerModal;
