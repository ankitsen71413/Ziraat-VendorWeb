// FormDatePicker.jsx
import { TextField } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { SX } from "@/utils/muiSx";

export default function FormDatePicker({
  name,
  label,
  optional = false,
  errors,
  icon = null,
  onClick,
}) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      defaultValue=""
      render={({ field }) => (
        <TextField
          {...field}
          fullWidth
          type="date"
          variant="outlined"
          label={label}
          required={!optional}
          error={!!errors}
          helperText={errors}
          sx={{
            ...SX,
            "& .MuiOutlinedInput-root": {
              ...SX["& .MuiOutlinedInput-root"],
              minHeight: 52, // match other inputs
            },
          }}
          InputLabelProps={{
            shrink: true, // always show label above
          }}
          InputProps={{
            endAdornment: icon
              ? { position: "end", children: icon, onClick }
              : null,
          }}
        />
      )}
    />
  );
}
