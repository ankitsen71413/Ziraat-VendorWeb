// import { FormProvider } from "react-hook-form";
// import FormInput from "@/components/shared/custom-inputs/FormInput";
// import FormActions from "./FormActions";
// import { useZodForm } from "../../hooks/useZodForm";
// import { bankAccountSchema } from "../../schemas/bankAccount.schema";

// export default function BankAccountModalForm({ onSubmit }) {
//   const methods = useZodForm(bankAccountSchema, {
//     bankDetails: {
//       accountHolder: "",
//       accountNumber: "",
//       ifsc: "",
//       bankName: "",
//       branchName: "",
//     },
//   });

//   const {
//     handleSubmit,
//     formState: { errors },
//   } = methods;

//   return (
//     <></>
//     // <FormProvider {...methods}>
//     //     {/* Bank Fields */}
//     //     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//     //       <FormInput
//     //         name="bankDetails.accountHolder"
//     //         label="Account Holder Name"
//     //         errors={errors?.bankDetails?.accountHolder?.message}
//     //       />

//     //       <FormInput
//     //         name="bankDetails.accountNumber"
//     //         label="Account Number"
//     //         type="phone"
//     //         errors={errors?.bankDetails?.accountNumber?.message}
//     //       />

//     //       <FormInput
//     //         name="bankDetails.ifsc"
//     //         label="IFSC Code"
//     //         errors={errors?.bankDetails?.ifsc?.message}
//     //       />

//     //       <FormInput
//     //         name="bankDetails.bankName"
//     //         label="Bank Name"
//     //         errors={errors?.bankDetails?.bankName?.message}
//     //       />

//     //       <FormInput
//     //         name="bankDetails.branchName"
//     //         label="Branch Name"
//     //         errors={errors?.bankDetails?.branchName?.message}
//     //       />
//     //     </div>

//     //     {/* Actions */}
//     //     <div className="flex justify-end gap-3 pt-4 border-t">
//     //       <FormActions
//     //         cancelLabel="Cancel"
//     //         submitLabel="Save"
//     //         onCancel={() => onSubmit(null)}
//     //         onSubmit={handleSubmit(onSubmit)}
//     //       />
//     //     </div>
//     // </FormProvider>
//   );
// }
