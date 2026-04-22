// import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
// import { Wallet } from "lucide-react";

// export default function FinancialPaymentSection({ control, errors }) {
//   return (
//     <div
//       className="
//       bg-[var(--color-white)]
//       rounded-2xl
//       overflow-hidden

//       border-0 shadow-none
//       md:border md:border-[var(--color-gray)]
//       md:shadow-sm

//       px-0 py-4
//       md:px-6 md:py-6
//       lg:px-8 lg:py-8
//     "
//     >
//       {/* Section Header */}
//       <div className="mb-6 md:mb-8">
//         <div className="flex flex-row items-start gap-4">
//           {/* Icon */}
//           <div className="p-2.5 md:p-3 bg-[var(--color-secondary)] bg-opacity-10 rounded-xl w-fit">
//             <Wallet className="h-4 w-4 md:h-6 md:w-6 text-[var(--color-white)]" />
//           </div>

//           {/* Text */}
//           <div>
//             <h3 className="text-base md:text-lg  text-[var(--color-black)]">
//               Payment Options
//             </h3>
//             <p className="text-xs md:text-sm text-[var(--color-black)]  mt-1 leading-snug md:leading-normal">
//               Configure how you accept payments and offer credit to farmers.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Inputs Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
//         <SingleSelectInput
//           control={control}
//           name="upiAvailable"
//           modalLabel="Digital Payment"
//           label="Accept UPI / Digital Payments?"
//           placeholder="Select Option"
//           options={[
//             { value: "yes", label: "Yes, Available" },
//             { value: "no", label: "No, Cash Only" },
//           ]}
//           error={errors?.upiAvailable?.message}
//         />

//         <SingleSelectInput
//           control={control}
//           name="creditFacility"
//           modalLabel="Credit Facility"
//           label="Offer Credit to Farmers?"
//           placeholder="Select Option"
//           options={[
//             { value: "yes", label: "Yes, Available" },
//             { value: "no", label: "No" },
//           ]}
//           error={errors?.creditFacility?.message}
//         />
//         {/*
//         <SingleSelectInput
//           control={control}
//           name="sellingViaZiraat"
//           modalLabel="Selling Via Ziraat"
//           label="Selling Via Ziraat"
//           placeholder="Select Option"
//           options={[
//             { value: "yes", label: "Yes" },
//             { value: "no", label: "No" },
//           ]}
//           error={errors?.sellingViaZiraat?.message}
//         /> */}
//         <SingleSelectInput
//           control={control}
//           name="sellingViaZiraat"
//           modalLabel="Selling Via Ziraat?"
//           label="Selling Via Ziraat?"
//           placeholder="Select Option"
//           options={[
//             { value: "yes", label: "Yes" },
//             { value: "no", label: "No" },
//           ]}
//           error={errors?.sellingViaZiraat?.message}
//         />
//       </div>
//       <p className="text-sm text-gray-500 mt-2">
//         Accounts will only be visible if you are selling via Ziraat and have UPI
//         payment enabled.
//       </p>
//     </div>
//   );
// }
import { useEffect } from "react";
import { useWatch, useFormContext } from "react-hook-form";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import { Wallet } from "lucide-react";

export default function FinancialPaymentSection({ control, errors }) {
  const { setValue } = useFormContext();

  // Watch values
  const sellingViaZiraat = useWatch({
    control,
    name: "sellingViaZiraat",
  });

  const creditFacility = useWatch({
    control,
    name: "creditFacility",
  });

  useEffect(() => {
    if (sellingViaZiraat === "no") {
      setValue("ziraatCreditFacility", "yes");
    }
  }, [sellingViaZiraat, setValue]);

  useEffect(() => {
    if (creditFacility === "no") {
      setValue("averageMonthlyCreditSales", 0);
    }
  }, [creditFacility, setValue]);

  return (
    <div
      className="
        bg-[var(--color-white)]
        rounded-2xl
        overflow-hidden
        border-0 shadow-none
        md:border md:border-[var(--color-gray)]
        md:shadow-sm
        px-0 py-4
        md:px-6 md:py-6
        lg:px-8 lg:py-8
      "
    >
      {/* Header */}
      <div className="mb-6 md:mb-8">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-[var(--color-secondary)] bg-opacity-10 rounded-xl w-fit">
            <Wallet className="h-5 w-5 text-[var(--color-white)]" />
          </div>

          <div>
            <h3 className="text-base md:text-lg text-[var(--color-black)]">
              Financial Information
            </h3>
            <p className="text-xs md:text-sm mt-1">
              Enter sales details and ZIRAAT preferences.
            </p>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* UPI */}
        <SingleSelectInput
          control={control}
          name="upiAvailable"
          modalLabel="Digital Payment"
          label="UPI / Digital Payments?"
          placeholder="Select"
          options={[
            { value: "yes", label: "Yes" },
            { value: "no", label: "No" },
          ]}
          error={errors?.upiAvailable?.message}
        />

        {/* Credit Facility */}
        <SingleSelectInput
          control={control}
          name="creditFacility"
          modalLabel="Credit Facility"
          label="Offer Credit?"
          placeholder="Select"
          options={[
            { value: "yes", label: "Yes" },
            { value: "no", label: "No" },
          ]}
          error={errors?.creditFacility?.message}
        />

        {/* Cash Sales */}
        {/* <FormPhoneInput
          name="averageMonthlyCashSales"
          label="Avg Monthly Cash Sales (₹)"
          placeholder="Enter amount"
          type="number"
          required
          errors={errors?.averageMonthlyCashSales?.message}
        />

        {creditFacility === "yes" && (
          <FormPhoneInput
            name="averageMonthlyCreditSales"
            label="Avg Monthly Credit Sales (₹)"
            placeholder="Enter amount"
            type="number"
            required
            errors={errors?.averageMonthlyCreditSales?.message}
          />
        )} */}

        <SingleSelectInput
          control={control}
          name="sellingViaZiraat"
          modalLabel="ZIRAAT Selling"
          label="Ready to Sell via ZIRAAT app?"
          placeholder="Select"
          options={[
            { value: "yes", label: "Yes" },
            { value: "no", label: "No" },
          ]}
          error={errors?.sellingViaZiraat?.message}
        />

        {/* {sellingViaZiraat === "yes" && (
          <SingleSelectInput
            control={control}
            name="ziraatCreditFacility"
            modalLabel="ZIRAAT Credit"
            label="Ready to Provide Credit via ZIRAAT App?"
            showRefreshIcon={false}
            placeholder=" "
            options={[
              { value: "yes", label: "Yes" },
              { value: "no", label: "No" },
            ]}
            error={errors?.ziraatCreditFacility?.message}
          />
        )} */}
      </div>

      <p className="text-sm text-gray-500 mt-4">
        ZIRAAT account visibility depends on selling and payment preferences.
      </p>
    </div>
  );
}
