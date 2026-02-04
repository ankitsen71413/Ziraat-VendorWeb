import React from "react";
import { useWatch } from "react-hook-form";
import { maskValue } from "../../maskValue";
import ToggleInput from "@/components/shared/form/inputs/ToggleInput";
import { PencilLineIcon, Trash2Icon } from "lucide-react";

export default function BankTableRow({
  totalAccounts,
  bank,
  index,
  control,
  handleToggleChange,
  onEdit,
  onDelete,
}) {
  // console.log(bank, "bank");

  const isActive = useWatch({
    control,
    name: `bankDetails.${index}.isActive`,
    defaultValue: bank.isActive,
  });

  return (
    <tr
      className={`
        relative transition-all duration-300 ease-in-out border-b group
        ${
          isActive
            ? "bg-[var(--color-white)] z-10 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)]" // Active: White bg + Shadow
            : "bg-[var(--color-black-hover)] hover:bg-[var(--color-white)]" // Inactive: Hover Black bg (light grey)
        }
        border-[var(--color-gray)] 
      `}
    >
      {/* Account Name */}
      <td className="py-5 px-4">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span
              className={`text-sm font-bold ${isActive ? "text-[var(--color-black)]" : "text-[var(--color-black)] opacity-50"}`}
            >
              {bank.accountHolderName}
            </span>
          </div>
        </div>
      </td>

      {/* Account Number (Pill) */}
      <td className="py-5 px-4">
        <span
          className={`
             text-sm px-3 py-1.5 rounded-md border transition-colors
            ${
              isActive
                ? "text-[var(--color-primary)] border-[var(--color-primary)] bg-[var(--color-black-hover)] font-semibold"
                : "text-[var(--color-black)] opacity-50 border-[var(--color-gray)]"
            }
          `}
        >
          {maskValue(bank.accountNumber, 3)}
        </span>
      </td>

      {/* Bank Name */}
      <td className="py-5 px-4">
        <span
          className={`text-sm font-medium ${isActive ? "text-[var(--color-black)]" : "text-[var(--color-black)] opacity-50"}`}
        >
          {bank.bankName}
        </span>
      </td>

      {/* IFSC Code */}
      <td className="py-5 px-4">
        <span
          className={`text-sm font-semibold  ${isActive ? "text-[var(--color-black)]" : "text-[var(--color-black)] opacity-50"}`}
        >
          {bank.ifscCode}
        </span>
      </td>

      {/* Toggle Button */}

      <td className="py-5 px-4 text-center">
        <div className="flex justify-center">
          <ToggleInput
            control={control}
            name={`bankDetails.${index}.isActive`}
            optional
            onValueChange={(val) => {
              handleToggleChange(val);
            }}
          />
        </div>
      </td>

      {/* <td className="py-5 px-4 text-center">
        {totalAccounts > 1 && (
          <div
            className={`
        flex justify-center transition-opacity duration-300
        ${isActive ? "opacity-100" : "opacity-50 group-hover:opacity-100"}
      `}
          >
            <ToggleInput
              control={control}
              name={`bankDetails.${index}.isActive`}
              optional
              onValueChange={(val) => {
                handleToggleChange(val);
              }}
            />
          </div>
        )}
      </td> */}

      {/* Actions */}

      <td className="py-5 px-4 text-right">
        <div className="flex justify-end gap-2 opacity-100">
          <button
            type="button"
            onClick={onEdit}
            className="p-2 text-[var(--color-primary)] hover:opacity-100 hover:text-[var(--color-primary)] hover:bg-[var(--color-black-hover)] rounded-lg transition-all"
            title="Edit Details"
          >
            <PencilLineIcon size={18} />
          </button>

          {totalAccounts > 1 && (
            <button
              type="button"
              onClick={onDelete}
              className="p-2 text-[var(--color-error)] hover:opacity-100 hover:text-[var(--color-error)] hover:bg-[var(--color-black-hover)] rounded-lg transition-all"
              title="Remove Account"
            >
              <Trash2Icon size={18} />
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}
