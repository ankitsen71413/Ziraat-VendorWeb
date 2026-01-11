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
}) 



{

  console.log(errors,"errorss......");
  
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
      size={size}
      helperText={errors}
      InputLabelProps={{
        shrink: true, // important for date fields so the label stays above
      }}
      InputProps={{
        endAdornment: icon ? (
          <InputAdornment position="end" onClick={onClick}>
            {icon}
          </InputAdornment>
        ) : null,
      }}
      FormHelperTextProps={{
        sx: { color: "var(--color-error)" },
      }}
      {...register(name)}
    />
  );
}
