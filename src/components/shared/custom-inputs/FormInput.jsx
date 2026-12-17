import { useState } from "react";
import { TextField, InputAdornment, IconButton } from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Controller, useFormContext } from "react-hook-form";
import { SX } from "@/utils/muiSx";

export default function FormInput({
  name,
  label,
  type = "text",
  errors,
  required = false,
  showInputLabel = true,
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      defaultValue=""
      render={({ field }) => (
        <div className="flex flex-col gap-1.5">
          {/* Top label */}
          {showInputLabel && (
            <label className="text-sm font-medium text-gray-800">
              {label}
              {required && <span className="ml-1 text-red-500">*</span>}
            </label>
          )}

          {/* TextField without MUI label, using label as placeholder */}
          <TextField
            {...field}
            value={field.value ?? ""}
            fullWidth
            variant="outlined"
            error={!!errors}
            helperText={errors}
            type={
              type === "password"
                ? showPassword
                  ? "text"
                  : "password"
                : type === "phone"
                  ? "tel"
                  : type
            }
            placeholder={label} // <-- use label as placeholder
            onChange={(e) => {
              if (type === "phone") {
                field.onChange(e.target.value.replace(/\D/g, ""));
              } else {
                field.onChange(e.target.value);
              }
            }}
            InputProps={{
              startAdornment:
                type === "phone" ? (
                  <InputAdornment position="start">+91</InputAdornment>
                ) : null,
              endAdornment:
                type === "password" ? (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      onClick={() => setShowPassword((p) => !p)}
                      sx={{ color: "var(--color-black)" }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ) : null,
            }}
            sx={SX}
            {...props}
          />
        </div>
      )}
    />
  );
}
