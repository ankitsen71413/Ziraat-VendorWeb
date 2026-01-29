import { TextField, InputAdornment } from "@mui/material";
import RequiredLabel from "@/components/ui/RequiredLabel";
import OptionalLabel from "@/components/ui/OptionalLabel";
import { useFormContext } from "react-hook-form";

export default function FormDateInput({
  name,
  label,
  errors,
  optional = false,
  size = "small",
  icon = null,
  onClick,
}) {
  const { register } = useFormContext();

  return (
    <TextField
      fullWidth
      type="date"
      defaultValue={""}
      label={
        optional ? (
          <OptionalLabel label={label} />
        ) : (
          <RequiredLabel label={label} />
        )
      }
      variant="outlined"
      // Note: We force 'medium' size style via sx if you want it to match FormInput exactly, 
      // but keeping 'size' prop passed in is fine too.
      size={size} 
      error={!!errors}
      helperText={errors}
      InputLabelProps={{
        shrink: true, 
      }}
      
      // UI STYLING MATCHING FormInput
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

          // 2. Hover Border
          "&:hover fieldset": {
            borderColor: "var(--color-black)", 
          },

          // 3. Focus/Click Border (Black, No Glow)
          "&.Mui-focused fieldset": {
            borderColor: "var(--color-black)",
            borderWidth: "1px",
          },

          // 4. Error Border
          "&.Mui-error fieldset": {
            borderColor: "var(--color-error)",
          },
          
          // Input Text Styling
          "& input": {
            color: "var(--color-black)", 
            padding: "14px 14px", // Matches FormInput comfortable padding
            fontSize: "0.95rem",
          },
        },
        
        // Label Styling
        "& .MuiInputLabel-root": {
          color: "var(--color-black)",
          opacity: 0.6,
          fontSize: "0.95rem",
          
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
          color: "var(--color-error)", // Enforce error color
        },
      }}

      InputProps={{
        endAdornment: icon ? (
          <InputAdornment position="end" onClick={onClick} sx={{ cursor: 'pointer' }}>
            {icon}
          </InputAdornment>
        ) : null,
      }}
      
      {...register(name)}
    />
  );
}