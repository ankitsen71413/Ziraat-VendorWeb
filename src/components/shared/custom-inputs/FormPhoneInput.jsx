import { Controller, useFormContext } from "react-hook-form";
import { TextField } from "@mui/material";
import { SX } from "@/utils/muiSx";

export default function FormPhoneInput({
  name,
  label,
  errors,
  required = false,
  countryCode = "+91",
}) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      defaultValue=""
      render={({ field }) => {
        const phoneValue = field.value || "";

        return (
          <div className="flex flex-col gap-1.5">
            {/* Top label */}
            <label className="text-sm font-medium text-gray-800">
              {label}
              {required && <span className="ml-1 text-red-500">*</span>}
            </label>

            <div className="flex gap-2 w-full">
              {/* Country Code */}
              <div className="w-[56px]">
                <TextField
                  value={countryCode}
                  fullWidth
                  variant="outlined"
                  sx={SX}
                  InputProps={{ readOnly: true }}
                />
              </div>

              {/* Phone Input */}
              <div className="flex-1">
                <TextField
                  fullWidth
                  required={required}
                  value={phoneValue}
                  placeholder={label} // <-- Added placeholder
                  error={!!errors}
                  helperText={errors}
                  variant="outlined"
                  inputMode="numeric"
                  InputLabelProps={{
                    shrink: Boolean(phoneValue),
                  }}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, "");
                    field.onChange(digits);
                  }}
                  sx={SX}
                />
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
