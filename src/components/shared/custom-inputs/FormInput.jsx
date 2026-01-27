import { useState } from "react";
import { TextField, InputAdornment, IconButton } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Controller, useFormContext } from "react-hook-form";

export default function FormInput({
  name,
  label,
  type = "text",
  errors,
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
        <TextField
          {...field}
          value={field.value ?? ""}
          fullWidth
          label={label}
          type={type === "password" && showPassword ? "text" : type}
          error={!!errors}
          helperText={errors}
          {...props}
          
          variant="outlined"
          sx={{
            "& .MuiOutlinedInput-root": {
              backgroundColor: "var(--color-white)",
              borderRadius: "10px",
              transition: "all 0.2s ease-in-out",
              
              // 1. Default Border
              "& fieldset": {
                borderColor: "var(--color-gray)",
                borderWidth: "1px",
              },

              // 2. Hover Border (Darker Gray/Black)
              "&:hover fieldset": {
                borderColor: "var(--color-black)", 
              },

              // 3. Focus/Click Border (CHANGED: Now Black instead of Green, No Glow)
              "&.Mui-focused fieldset": {
                borderColor: "var(--color-black)", // Changed from primary(green) to black
                borderWidth: "1px",
                // Removed boxShadow (the glow)
              },

              // 4. Error Border
              "&.Mui-error fieldset": {
                borderColor: "var(--color-error)",
              },
              
              // Input Text Styling
              "& input": {
                color: "var(--color-black)", 
                padding: "14px 14px",
                fontSize: "0.95rem",
              },
            },
            
            // Label Styling
            "& .MuiInputLabel-root": {
              color: "var(--color-black)",
              opacity: 0.6,
              fontSize: "0.95rem",
              
              // Focus Label Color (CHANGED: Now Black instead of Green)
              "&.Mui-focused": {
                color: "var(--color-black)", 
                opacity: 1,
              },
              "&.Mui-error": {
                color: "var(--color-error)",
              },
            },

            // Helper Text Styling
            "& .MuiFormHelperText-root": {
              marginLeft: "4px",
              marginTop: "6px",
              fontSize: "0.75rem",
              "&.Mui-error": {
                color: "var(--color-error)",
              },
            },
          }}

          InputProps={{
            endAdornment:
              type === "password" ? (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword((s) => !s)}
                    edge="end"
                    size="small"
                    sx={{ 
                      color: "var(--color-black)", 
                      opacity: 0.5,
                      "&:hover": { opacity: 1, color: "var(--color-black)" } // Changed hover to black
                    }}
                  >
                    {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                  </IconButton>
                </InputAdornment>
              ) : null,
          }}
        />
      )}
    />
  );
}