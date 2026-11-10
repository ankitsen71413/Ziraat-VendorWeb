import React, { useState } from "react";
import FormField from "@/features/deleteaccount/components/Formfield";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialValues = {
  name: "",
  email: "",
  mobileNumber: "",
  password: "",
  confirmPassword: "",
};

const validate = (values, confirmed) => {
  const errors = {};
  // Name and email are optional, but email must be valid if it is filled in
  if (values.name.trim() && values.name.trim().length < 2)
    errors.name = "Enter your full name.";
  if (values.email.trim() && !EMAIL_REGEX.test(values.email.trim()))
    errors.email = "Enter a valid email address.";
  if (!/^\d{10}$/.test(values.mobileNumber))
    errors.mobileNumber = "Enter your 10-digit phone number.";
  if (!values.password) errors.password = "Enter your password.";
  if (!values.confirmPassword)
    errors.confirmPassword = "Re-enter your password.";
  else if (values.password !== values.confirmPassword)
    errors.confirmPassword = "Passwords do not match.";
  if (!confirmed) errors.confirmed = "Tick this box to continue.";
  return errors;
};

const DeleteAccountForm = ({ onSubmit, isLoading, serverError }) => {
  const [values, setValues] = useState(initialValues);
  const [confirmed, setConfirmed] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next =
      name === "mobileNumber" ? value.replace(/\D/g, "").slice(0, 10) : value;
    setValues((prev) => ({ ...prev, [name]: next }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values, confirmed);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // Only phone + password go to the login API
    onSubmit({ mobileNumber: values.mobileNumber, password: values.password });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_rgba(15,23,42,0.06)] md:p-7"
    >
      <FormField
        id="name"
        label="Full name"
        autoComplete="name"
        value={values.name}
        onChange={handleChange}
        error={errors.name}
      />
      <FormField
        id="email"
        label="Email"
        type="email"
        autoComplete="email"
        value={values.email}
        onChange={handleChange}
        error={errors.email}
      />
      <FormField
        id="mobileNumber"
        required
        label="Phone number"
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        value={values.mobileNumber}
        onChange={handleChange}
        error={errors.mobileNumber}
      />
      <FormField
        id="password"
        required
        label="Password"
        type="password"
        autoComplete="current-password"
        value={values.password}
        onChange={handleChange}
        error={errors.password}
      />
      <FormField
        id="confirmPassword"
        required
        label="Confirm password"
        type="password"
        autoComplete="current-password"
        value={values.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
      />

      <label className="mb-2 mt-1 flex cursor-pointer items-start gap-2.5 text-[15px] text-slate-800">
        <input
          type="checkbox"
          checked={confirmed}
          onChange={(e) => {
            setConfirmed(e.target.checked);
            if (errors.confirmed)
              setErrors((prev) => ({ ...prev, confirmed: undefined }));
          }}
          className="mt-0.5 h-5 w-5 shrink-0 accent-red-700"
        />
        <span>
          I understand my account and all its data will be permanently deleted.
          <span className="ml-0.5 text-red-600" aria-hidden="true">
            *
          </span>
        </span>
      </label>
      {errors.confirmed && (
        <p role="alert" className="mt-1.5 text-sm text-red-700">
          {errors.confirmed}
        </p>
      )}

      {serverError && (
        <div
          role="alert"
          className="mt-4 rounded-[10px] bg-red-50 px-3.5 py-3 text-[15px] font-medium text-red-800"
        >
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="mt-5 flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-[10px] bg-red-700 text-base font-semibold text-white transition hover:bg-red-800 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-red-700/40 disabled:cursor-not-allowed disabled:opacity-75 disabled:hover:bg-red-700"
      >
        {isLoading ? (
          <>
            <span
              aria-hidden="true"
              className="h-[18px] w-[18px] animate-spin rounded-full border-[2.5px] border-white/40 border-t-white"
            />
            Deleting account…
          </>
        ) : (
          "Delete my account"
        )}
      </button>
    </form>
  );
};

export default DeleteAccountForm;
