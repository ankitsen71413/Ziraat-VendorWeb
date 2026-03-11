import React from "react";
import { TextField, MenuItem } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import OptionalLabel from "@/components/ui/OptionalLabel";
import RequiredLabel from "@/components/ui/RequiredLabel";
import { SX } from "@/utils/muiSx";

export default function SelectField({
  name,
  label,
  errors,
  options,
  optional = false,
  showOptionalLabel = true,
  size = "small",
  isMultiple = false,
  disabled = false,
}) {
  const { control } = useFormContext();
  const isRequired = !optional;
  const errorMessage = errors?.message || errors || "";

  const renderLabel = () => {
    if (!optional) return <RequiredLabel label={label} required />;
    if (optional && showOptionalLabel) return <OptionalLabel label={label} />;
    return label;
  };

  const shouldShrink = (val) =>
    isMultiple ? Array.isArray(val) && val.length > 0 : Boolean(val);

  return (
    <Controller
      name={name}
      control={control}
      defaultValue={isMultiple ? [] : ""} // 🔥 Critical
      rules={{ required: isRequired ? `${label} is required` : false }}
      render={({ field }) => {
        const safeValue = isMultiple
          ? Array.isArray(field.value)
            ? field.value
            : []
          : (field.value ?? ""); // 🔥 Critical

        return (
          <TextField
            select
            fullWidth
            size={size}
            label={renderLabel()}
            value={safeValue}
            onChange={(e) => field.onChange(e.target.value)}
            helperText={errorMessage} // string message
            error={!!errors} // boolean
            disabled={disabled}
            variant="outlined"
            sx={{
              ...SX,
              "& .MuiOutlinedInput-root": {
                ...SX["& .MuiOutlinedInput-root"],
                minHeight: "51px", // sets overall input height
                "& input": {
                  ...SX["& .MuiOutlinedInput-root"]["& input"],
                  padding: "14px", // adjust padding to center text vertically
                },
              },
            }}
          >
            {options.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>
                {opt.label}
              </MenuItem>
            ))}
          </TextField>
        );
      }}
    />
  );
}
