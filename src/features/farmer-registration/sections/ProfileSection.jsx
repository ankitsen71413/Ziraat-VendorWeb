import FileUploadField from "@/components/shared/custom-inputs/FileUploadField";
import FormInput from "@/components/shared/custom-inputs/FormInput";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import FormLayout from "@/components/shared/FormLayout";
import { Controller } from "react-hook-form";
import SelectField from "@/components/shared/custom-inputs/SelectField";
import FormFileInput from "@/components/shared/custom-inputs/FormFileInput";

export default function ProfileSection({ register,errors, control, onProfilePicChange }) {
  const iconStyle = { color: "var(--color-secondary)", fontSize: 20 };


  return (
    <FormLayout>
      <FormInput
        name="fullName"
        label="Full Name"
        errors={errors.fullName?.message}
        icon={<AccountCircleIcon sx={iconStyle} />}
      />
      <FormInput
        name="email"
        label="Email (optional)"
        type="email"
        errors={errors.email?.message}
        icon={<EmailIcon sx={iconStyle} />}
      />
      <FormInput
        name="phone"
        label="Mobile Number (OTP Linked)"
        type="tel"
        errors={errors.phone?.message}
        icon={<PhoneIcon sx={iconStyle} />}
      />
      <FormInput
        name="age"
        label="Age"
        type="number"
        errors={errors.age?.message}
      />

      <SelectField
        name="gender"
        control={control}
        label="Gender"
        errors={errors.gender?.message}
        options={[
          { value: "", label: "Select Gender" },
          { value: "male", label: "Male" },
          { value: "female", label: "Female" },
          { value: "other", label: "Other" },
        ]}
      />

       <FormFileInput
name="profilePic"  // <--- CHANGED from "profilePic"        label="Upload Profile Picture"
        control={control}
        errors={errors?.profilePic?.message}
        // 3. Connect the change event to the parent's handler
        // Note: Check how your FormFileInput handles onChange. 
        // If it's a standard input wrapper, you might need to pass it via props like this:
        onChange={onProfilePicChange} 
      />
      {/* <Controller
        name="profilePic"
        control={control}
        render={({ field, fieldState }) => (
          <FileUploadField
            {...field}
            label="Upload Profile"
            errors={fieldState.error ? { profilePic: fieldState.error } : {}}
            onFilesChange={(files) => field.onChange(files)}
            // showPreview
            optional
          />
        )}
      /> */}

      <FormInput
        name="password"
        label="Password"
        type="password"
        errors={errors.password?.message}
        icon={<LockIcon sx={iconStyle} />}
      />
      <FormInput
        name="confirmPassword"
        label="Confirm Password"
        type="password"
        errors={errors.confirmPassword?.message}
        icon={<LockIcon sx={iconStyle} />}
      />
    </FormLayout>
  );
}
