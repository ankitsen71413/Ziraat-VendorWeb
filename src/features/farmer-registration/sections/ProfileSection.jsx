import { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";

import FormLayout from "@/components/shared/FormLayout";
import FormPhoneInput from "@/components/shared/custom-inputs/FormPhoneInput";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import ConsentModal from "@/components/shared/ConsentModal";

import { CheckSquare, Square, ShieldCheck } from "lucide-react";

export default function ProfileSection({ errors, control }) {
  const { setValue, watch } = useFormContext();

  const iconStyle = { color: "var(--color-secondary)", fontSize: 20 };

  const [openConsent, setOpenConsent] = useState(false);

  // ✅ STORE MODAL STATE (important)
  const [consentState, setConsentState] = useState({
    checks: [],
    confirmed: false,
    isValid: false,
  });

  const consentValue = watch("consent");

  const handleAgree = () => {
    setValue("consent", true, {
      shouldValidate: true,
      shouldDirty: true,
    });

    setOpenConsent(false);

    // ❌ REMOVE THIS (wrong place)
    // sendOtp();
  };

  // ✅ HANDLE STATE FROM MODAL
  const handleConsentStateChange = (state) => {
    setConsentState(state);

    setValue("consent", state.isValid, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  return (
    <>
      <FormLayout>
        <FormPhoneInput
          name="fullName"
          label="Full Name"
          errors={errors.fullName?.message}
          required
          type="name"
          icon={<AccountCircleIcon sx={iconStyle} />}
        />

        <FormPhoneInput
          name="phone"
          label="Mobile Number (OTP Linked)"
          type="phone"
          required
          errors={errors.phone?.message}
          icon={<PhoneIcon sx={iconStyle} />}
        />

        <SingleSelectInput
          name="gender"
          control={control}
          label="Gender"
          showRefreshIcon={false}
          error={errors.gender?.message}
          options={[
            { value: "male", label: "Male" },
            { value: "female", label: "Female" },
            { value: "other", label: "Other" },
          ]}
        />

        <FormPhoneInput
          name="age"
          label="Age"
          type="age"
          placeholder="Enter age (18-120)"
          required
          errors={errors.age?.message}
        />

        <FormPhoneInput
          name="email"
          label="Email (optional)"
          type="email"
          errors={errors.email?.message}
          icon={<EmailIcon sx={iconStyle} />}
        />

        <FormPhoneInput
          name="password"
          label="Password"
          type="password"
          required
          errors={errors.password?.message}
          icon={<LockIcon sx={iconStyle} />}
        />

        <FormPhoneInput
          name="confirmPassword"
          label="Confirm Password"
          type="password"
          required
          errors={errors.confirmPassword?.message}
          icon={<LockIcon sx={iconStyle} />}
        />

        {/* CONSENT UI */}
        <div className="mt-4">
          <div
            onClick={() => {
              setOpenConsent(true);
            }}
            className="
              flex gap-3
              px-3 py-3
              rounded-lg
              cursor-pointer
              transition
              hover:border-[var(--color-primary)]
              hover:bg-[var(--color-primary)]/5
            "
          >
            {/* Checkbox */}
            <Controller
              name="consent"
              control={control}
              defaultValue={false}
              render={({ field }) => (
                <div className="shrink-0 pt-[2px]">
                  {field.value ? (
                    <CheckSquare
                      size={20}
                      className="text-[var(--color-primary)]"
                    />
                  ) : (
                    <Square size={20} className="text-gray-400" />
                  )}
                </div>
              )}
            />

            <div className="flex flex-col gap-1 flex-1">
              <div className="flex items-center flex-wrap gap-1.5">
                <ShieldCheck
                  size={16}
                  className="text-[var(--color-primary)]"
                />

                <span className="text-xs sm:text-sm font-medium text-[var(--color-black)]">
                  I agree to the
                </span>

                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenConsent(true);
                  }}
                  className="
                    text-xs sm:text-sm
                    font-semibold
                    text-[var(--color-primary)]
                    underline
                    underline-offset-2
                  "
                >
                  User Consent Policy
                </span>
              </div>

              <p className="text-xs text-[var(--color-overlay)] leading-relaxed">
                Your data will be securely stored and used only for account
                verification and service improvement.
              </p>
            </div>
          </div>

          {errors.consent && (
            <p className="text-xs text-[var(--color-error)] mt-1 ml-7">
              {errors.consent.message}
            </p>
          )}
        </div>
      </FormLayout>

      {/* MODAL */}
      <ConsentModal
        open={openConsent}
        onClose={() => setOpenConsent(false)}
        onAgree={handleAgree}
        onStateChange={handleConsentStateChange}
        initialChecks={consentState.checks}      
        initialConfirmed={consentState.confirmed} 
      />
    </>
  );
}