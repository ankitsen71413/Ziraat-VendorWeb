import { useState } from "react";
import { TextField, InputAdornment, IconButton } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useFormContext } from "react-hook-form";

export default function FormInput({
  // register,
  name,
  label,
  type = "text",
  errors,
  value,
  onChange,
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
    // const { register } = useFormContext();
    // console.log(useFormContext(),"context");


  // Try to get RHF context
  const methods = useFormContext();
  const register = methods?.register;

  const rhfProps = register && name ? register(name) : {};

  return (
    <TextField
      fullWidth
      label={label}
      type={type === "password" && showPassword ? "text" : type}
      error={!!errors}
      helperText={errors}
      value={register ? undefined : value}
      onChange={register ? undefined : onChange}
      {...rhfProps}
      {...props}
      InputProps={{
        endAdornment:
          type === "password" ? (
            <InputAdornment position="end">
              <IconButton onClick={() => setShowPassword((s) => !s)}>
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ) : null,
      }}
    />
  );
}
