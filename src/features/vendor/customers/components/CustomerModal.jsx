import { useState } from "react";
import FormTextArea from "@/components/shared/custom-inputs/FormTextArea";
import { X } from "lucide-react";

const CustomerModal = ({
  showForm,
  setShowForm,
  register,
  errors,
}) => {

  const [showCustomerPopup, setShowCustomerPopup] = useState(false);
  const [giveCredit, setGiveCredit] = useState("no");

  // STATIC CUSTOMER DATA
  const [customer, setCustomer] = useState({
    name: "John Doe",
    email: "john@gmail.com",
    mobile: "1234567890",
    credit: "",
    startDate: "2026-03-01",
    endDate: "2026-04-01",
  });

  if (!showForm) return null;

  const handleSearch = () => {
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

    console.log(finalData);

    setShowCustomerPopup(false);
    setShowForm(false);
  };

  return (
    <>
      {/* MAIN SEARCH MODAL */}
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">

        <div className="bg-white rounded-xl w-[400px] p-6 relative shadow-xl">

          <button
            onClick={() => setShowForm(false)}
            className="absolute right-4 top-4"
          >
            <X size={20} />
          </button>

          <h3 className="text-lg font-semibold mb-4">Search Customer</h3>

          <div className="flex gap-3 items-start">

            <FormTextArea
              name="mobile"
              label="Enter Mobile Number"
              rows={1}
              register={register}
              errors={errors?.mobile}
              required={true}
            />

            <button
              onClick={handleSearch}
              className="bg-[var(--color-primary)] text-white px-4 py-2 rounded-lg h-[40px]"
            >
              Search
            </button>

          </div>

        </div>
      </div>


      {/* CUSTOMER DETAILS POPUP */}
      {showCustomerPopup && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[60]">

          <div className="bg-white w-[500px] rounded-xl p-6 relative shadow-xl">

            <button
              onClick={() => setShowCustomerPopup(false)}
              className="absolute right-4 top-4"
            >
              <X size={20} />
            </button>

            <h3 className="text-lg font-semibold mb-5">
              Customer Details
            </h3>

            <div className="grid grid-cols-2 gap-4">

              <div>
                <label className="text-sm text-[var(--color-black)]">Name</label>
                <p className="font-medium">{customer.name}</p>
              </div>

              <div>
                <label className="text-sm text-[var(--color-black)]">Email</label>
                <p className="font-medium">{customer.email}</p>
              </div>

              <div>
                <label className="text-sm text-[var(--color-black)]">Mobile</label>
                <p className="font-medium">{customer.mobile}</p>
              </div>

              <div>
                <label className="text-sm text-[var(--color-black)]">Start Date</label>
                <p className="font-medium">{customer.startDate}</p>
              </div>

              <div>
                <label className="text-sm text-[var(--color-black)]">End Date</label>
                <p className="font-medium">{customer.endDate}</p>
              </div>

              {/* RADIO BUTTON */}
              <div className="col-span-2">
                <label className="text-sm text-[var(--color-black)] block mb-1">
                  Allow Credit
                </label>

                <div className="flex gap-6">

                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="creditOption"
                      value="yes"
                      checked={giveCredit === "yes"}
                      onChange={() => setGiveCredit("yes")}
                    />
                    Yes
                  </label>

                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="creditOption"
                      value="no"
                      checked={giveCredit === "no"}
                      onChange={() => setGiveCredit("no")}
                    />
                    No
                  </label>

                </div>
              </div>

              {/* CREDIT INPUT */}
              {giveCredit === "yes" && (
                <div className="col-span-2">

                  <label className="text-sm text-[var(--color-black)]">
                    Max Credit
                  </label>

                  <input
                    type="number"
                    value={customer.credit}
                    onChange={handleCreditChange}
                    placeholder="Enter Credit Amount"
                    className="w-full border rounded-lg p-2 mt-1"
                  />

                </div>
              )}

            </div>

            <div className="flex justify-end gap-3 mt-6">

              <button
                onClick={() => setShowCustomerPopup(false)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="bg-[var(--color-primary)] text-white px-4 py-2 rounded-lg"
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