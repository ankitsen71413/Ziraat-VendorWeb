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
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import ContentWrapper from "@/components/shared/ContentWrapper";

export default function ProfileSection({
  register,
  errors,
  control,
  onProfilePicChange,
}) {
  const iconStyle = { color: "var(--color-secondary)", fontSize: 20 };

  return (
    <FormLayout>
      <FormInput
        name="fullName"
        label="Full Name"
        errors={errors.fullName?.message}
        required={true}
        icon={<AccountCircleIcon sx={iconStyle} />}
      />

      <FormPhoneInput
        name="phone"
        label="Mobile Number (OTP Linked)"
        type="tel"
        required={true}
        errors={errors.phone?.message}
        icon={<PhoneIcon sx={iconStyle} />}
      />

      {/* <SelectField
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
      /> */}

      <SingleSelectInput
        name="gender"
        control={control}
        label="Gender"
        error={errors.gender?.message}
        options={[
          { value: "", label: "Select Gender" },
          { value: "male", label: "Male" },
          { value: "female", label: "Female" },
          { value: "other", label: "Other" },
        ]}
      />

      <FormInput
        name="age"
        label="Age"
        type="number"
        required={true}
        errors={errors.age?.message}
      />

      <FormInput
        name="email"
        label="Email (optional)"
        type="email"
        errors={errors.email?.message}
        // required={true}
        icon={<EmailIcon sx={iconStyle} />}
      />

      <FormInput
        name="password"
        label="Password"
        type="password"
        required={true}
        errors={errors.password?.message}
        icon={<LockIcon sx={iconStyle} />}
      />

      <FormInput
        name="confirmPassword"
        label="Confirm Password"
        type="password"
        required={true}
        errors={errors.confirmPassword?.message}
        icon={<LockIcon sx={iconStyle} />}
      />

      {/* <FormFileInput
        name="profilePic"
        control={control}
        errors={errors?.profilePic?.message}
        onChange={onProfilePicChange}
      /> */}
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
      {/* <SingleSelectInput
        name="gender"
        control={control}
        label="Gender"
        error={errors.gender?.message}
        options={[
          { value: "", label: "Select Gender" },
          { value: "male", label: "Male" },
          { value: "female", label: "Female" },
          { value: "other", label: "Other" },
        ]}
      /> */}
    </FormLayout>
  );
}
