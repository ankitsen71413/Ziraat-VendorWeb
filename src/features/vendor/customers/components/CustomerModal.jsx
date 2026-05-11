import { useState } from "react";
import { X } from "lucide-react";
import { useFormContext } from "react-hook-form";
import FormNumberInput from "@/components/shared/custom-inputs/FormPhoneInput";

const CustomerModal = ({ showForm, setShowForm, errors }) => {
  const { getValues } = useFormContext(); // ✅ important

  const [showCustomerPopup, setShowCustomerPopup] = useState(false);
  const [giveCredit, setGiveCredit] = useState("no");

  const [customer, setCustomer] = useState({
    name: "John Doe",
    email: "john@gmail.com",
    mobile: "1234567890",
    credit: "",
    startDate: "2026-03-01",
    endDate: "2026-04-01",
  });

  if (!showForm) return null;

  // ✅ SEARCH HANDLER
  const handleSearch = () => {
    const mobile = getValues("mobile"); // get value from form

    setCustomer((prev) => ({
      ...prev,
      mobile,
    }));

    console.log("Searching for:", mobile);

    setShowCustomerPopup(true);
  };

  const handleCreditChange = (e) => {
    setCustomer({
      ...customer,
      credit: e.target.value,
    });
  };

  const handleSave = () => {
    const finalData = {
      ...customer,
      giveCredit,
    };

    console.log("FINAL CUSTOMER:", finalData);

    setShowCustomerPopup(false);
    setShowForm(false);
  };

  return (
    <>
      {/* SEARCH MODAL */}
      <div className="fixed inset-0 bg-[var(--color-overlay)] backdrop-blur-sm flex items-center justify-center z-50 px-3">
        <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-xl w-full max-w-[500px] p-4 sm:p-6 relative shadow-sm">
          <button
            onClick={() => setShowForm(false)}
            className="absolute right-3 top-3 text-[var(--color-muted-text)] hover:text-[var(--color-black)] transition"
          >
            <X size={18} />
          </button>

          <h3 className="text-base sm:text-lg font-semibold mb-4 text-[var(--color-black)]">
            Search Customer
          </h3>

          <div className="flex flex-col sm:flex-row sm:items-end gap-3">
            {/* ✅ FIXED INPUT */}
            <div className="w-full">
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
              className="bg-[var(--color-primary)] text-[var(--color-white)]
             px-4 h-[52px] rounded-lg text-sm w-full sm:w-auto
             hover:bg-[var(--color-primary-hover)] transition"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* CUSTOMER DETAILS MODAL */}
      {showCustomerPopup && (
        <div className="fixed inset-0 bg-[var(--color-overlay)] backdrop-blur-sm flex items-center justify-center z-[60] px-3">
          <div className="bg-[var(--color-white)] border border-[var(--color-border)] w-full max-w-[480px] rounded-xl p-4 sm:p-6 relative shadow-sm">
            <button
              onClick={() => setShowCustomerPopup(false)}
              className="absolute right-3 top-3 text-[var(--color-muted-text)] hover:text-[var(--color-black)] transition"
            >
              <X size={18} />
            </button>

            <h3 className="text-base sm:text-lg font-semibold mb-4 text-[var(--color-black)]">
              Customer Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="text-xs sm:text-sm text-[var(--color-muted-text)]">
                  Name
                </label>
                <p className="font-medium text-sm text-[var(--color-black)]">
                  {customer.name}
                </p>
              </div>

              <div>
                <label className="text-xs sm:text-sm text-[var(--color-muted-text)]">
                  Email
                </label>
                <p className="font-medium text-sm text-[var(--color-black)]">
                  {customer.email}
                </p>
              </div>

              <div>
                <label className="text-xs sm:text-sm text-[var(--color-muted-text)]">
                  Mobile
                </label>
                <p className="font-medium text-sm text-[var(--color-black)]">
                  {customer.mobile}
                </p>
              </div>

              <div>
                <label className="text-xs sm:text-sm text-[var(--color-muted-text)]">
                  Start Date
                </label>
                <p className="font-medium text-sm text-[var(--color-black)]">
                  {customer.startDate}
                </p>
              </div>

              <div>
                <label className="text-xs sm:text-sm text-[var(--color-muted-text)]">
                  End Date
                </label>
                <p className="font-medium text-sm text-[var(--color-black)]">
                  {customer.endDate}
                </p>
              </div>

              {/* RADIO */}
              <div className="col-span-1 sm:col-span-2">
                <label className="text-xs sm:text-sm block mb-1 text-[var(--color-black)]">
                  Allow Credit
                </label>

                <div className="flex gap-4 text-sm text-[var(--color-black)]">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      value="yes"
                      checked={giveCredit === "yes"}
                      onChange={() => setGiveCredit("yes")}
                      className="accent-[var(--color-primary)]"
                    />
                    Yes
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      value="no"
                      checked={giveCredit === "no"}
                      onChange={() => setGiveCredit("no")}
                      className="accent-[var(--color-primary)]"
                    />
                    No
                  </label>
                </div>
              </div>

              {/* CREDIT INPUT */}
              {giveCredit === "yes" && (
                <div className="col-span-1 sm:col-span-2">
                  <label className="text-xs sm:text-sm text-[var(--color-muted-text)]">
                    Max Credit
                  </label>

                  <input
                    type="number"
                    value={customer.credit}
                    onChange={handleCreditChange}
                    placeholder="Enter Credit Amount"
                    className="w-full border border-[var(--color-border)] bg-[var(--color-white)]
                               text-[var(--color-black)] placeholder:text-[var(--color-muted-text)]
                               rounded-lg p-2 mt-1 text-sm"
                  />
                </div>
              )}
            </div>

            {/* BUTTONS */}
            <div className="flex justify-end gap-2 sm:gap-3 mt-4">
              <button
                onClick={() => setShowCustomerPopup(false)}
                className="px-3 py-1.5 border border-[var(--color-border)]
                           text-[var(--color-black)] rounded-lg text-sm
                           hover:bg-[var(--color-muted)] transition"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="bg-[var(--color-primary)] text-[var(--color-white)]
                           px-3 py-1.5 rounded-lg text-sm
                           hover:bg-[var(--color-primary-hover)] transition"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CustomerModal;
