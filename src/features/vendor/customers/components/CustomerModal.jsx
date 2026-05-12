import { useState } from "react";
import { User2Icon } from "lucide-react";
import { useFormContext } from "react-hook-form";
import FormNumberInput from "@/components/shared/custom-inputs/FormPhoneInput";
import Modal from "@/components/shared/Modal";

const CustomerModal = ({
  showForm,
  setShowForm,
  errors,
}) => {
  const { getValues } = useFormContext();

  const [showCustomerPopup, setShowCustomerPopup] =
    useState(false);

  const [giveCredit, setGiveCredit] =
    useState("no");

  const [customer, setCustomer] =
    useState({
      name: "John Doe",
      mobile: "1234567890",
      credit: "",
      startDate: "2026-03-01",
    });

  // SEARCH HANDLER
  const handleSearch = () => {
    const mobile =
      getValues("mobile");

    setCustomer((prev) => ({
      ...prev,
      mobile,
    }));

    console.log(
      "Searching for:",
      mobile
    );

    setShowCustomerPopup(true);
  };

  const handleCreditChange = (
    e
  ) => {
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

    console.log(
      "FINAL CUSTOMER:",
      finalData
    );

    setShowCustomerPopup(false);
    setShowForm(false);
  };

  return (
    <>
      {/* SEARCH MODAL */}
      <Modal
        open={showForm}
        onClose={() =>
          setShowForm(false)
        }
        title="Search Customer"
      >
        <div className="flex flex-col sm:flex-row sm:items-end gap-3">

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
            className="
              bg-[var(--color-primary)]
              text-[var(--color-white)]
              px-4 h-[52px]
              rounded-lg text-sm
              w-full sm:w-auto
              hover:bg-[var(--color-primary-hover)]
              transition
            "
          >
            Search
          </button>
        </div>
      </Modal>

      {/* CUSTOMER DETAILS MODAL */}
      <Modal
        open={showCustomerPopup}
        onClose={() =>
          setShowCustomerPopup(false)
        }
        title=""
      >
        {/* Header */}
        <div className="flex items-center gap-3 pb-5 border-b border-[var(--color-border)]">

          <div
            className="
              w-12 h-12 rounded-2xl
              bg-[var(--color-secondary)]
              text-white
              flex items-center justify-center
              shadow-sm
            "
          >
            <User2Icon
              size={22}
              strokeWidth={2.2}
            />
          </div>

          <div>
            <h3 className="text-[20px] font-bold text-[var(--color-black)]">
              Customer Details
            </h3>

            <p className="text-[13px] text-[var(--color-muted-text)] mt-1">
              View and manage customer
              information
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="pt-6">

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {[
              {
                label: "Name",
                value:
                  customer.name,
              },
              {
                label: "Mobile",
                value:
                  customer.mobile,
              },
              {
                label:
                  "Start Date",
                value:
                  customer.startDate,
              },
            ].map(
              (
                item,
                index
              ) => (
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
                    {
                      item.label
                    }
                  </label>

                  <p className="text-[14px] font-semibold text-[var(--color-black)] mt-2 break-words">
                    {item.value ||
                      "—"}
                  </p>
                </div>
              )
            )}

            {/* Credit */}
            <div className="sm:col-span-2 rounded-2xl border border-[var(--color-border)] p-4">

              <div className="flex items-center justify-between flex-wrap gap-4">

                <div>
                  <h4 className="text-[14px] font-semibold text-[var(--color-black)]">
                    Allow Credit
                  </h4>

                  <p className="text-[12px] text-[var(--color-muted-text)] mt-1">
                    Enable customer
                    credit access
                  </p>
                </div>

                <div className="flex items-center gap-3">

                  {[
                    "yes",
                    "no",
                  ].map(
                    (
                      value
                    ) => (
                      <label
                        key={
                          value
                        }
                        className={`
                          flex items-center gap-2
                          px-4 py-2 rounded-xl
                          border cursor-pointer transition
                          ${
                            giveCredit ===
                            value
                              ? "border-[var(--color-secondary)] bg-[var(--color-muted)]"
                              : "border-[var(--color-border)]"
                          }
                        `}
                      >
                        <input
                          type="radio"
                          checked={
                            giveCredit ===
                            value
                          }
                          onChange={() =>
                            setGiveCredit(
                              value
                            )
                          }
                          className="accent-[var(--color-secondary)]"
                        />

                        <span className="text-sm font-medium capitalize">
                          {
                            value
                          }
                        </span>
                      </label>
                    )
                  )}
                </div>
              </div>

              {/* Credit Input */}
              {giveCredit ===
                "yes" && (
                <div className="mt-4">
                  <label className="text-[12px] font-medium text-[var(--color-muted-text)] block mb-2">
                    Maximum
                    Credit
                    Amount
                  </label>

                  <input
                    type="number"
                    value={
                      customer.credit
                    }
                    onChange={
                      handleCreditChange
                    }
                    placeholder="Enter credit amount"
                    className="
                      h-12 w-full rounded-xl
                      border border-[var(--color-border)]
                      bg-[var(--color-white)]
                      px-4 text-sm
                      outline-none
                      focus:ring-2
                      focus:ring-[var(--color-secondary)]
                      transition
                    "
                  />
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-6">

            <button
              onClick={() =>
                setShowCustomerPopup(
                  false
                )
              }
              className="
                h-11 px-5 rounded-xl
                border border-[var(--color-border)]
                text-[var(--color-black)]
                hover:bg-[var(--color-muted)]
                transition-all
                font-medium
              "
            >
              Cancel
            </button>

            <button
              onClick={
                handleSave
              }
              className="
                h-11 px-6 rounded-xl
                bg-[var(--color-secondary)]
                text-white
                hover:opacity-90
                shadow-sm hover:shadow-md
                transition-all
                font-medium
              "
            >
              Save Changes
            </button>

          </div>
        </div>
      </Modal>
    </>
  );
};

export default CustomerModal;
