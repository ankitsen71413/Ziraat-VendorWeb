import React, { useState } from "react";

const EyeIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M9.9 5.2A9.8 9.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.1 4M6.6 6.6A16.6 16.6 0 0 0 2 12s3.6 7 10 7a9.7 9.7 0 0 0 4.4-1" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    <path d="m3 3 18 18" />
  </svg>
);

const FormField = ({
  id,
  label,
  type = "text",
  error,
  required = false,
  ...inputProps
}) => {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="mb-[18px]">
      <label
        htmlFor={id}
        className="mb-1.5 block text-[15px] font-semibold text-slate-900"
      >
        {label}
        {required && (
          <span className="ml-0.5 text-red-600" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div
        className={`flex items-center rounded-[10px] border-[1.5px] bg-white transition focus-within:ring-[3px] ${
          error
            ? "border-red-700 focus-within:border-red-700 focus-within:ring-red-700/20"
            : "border-slate-300 focus-within:border-emerald-800 focus-within:ring-emerald-800/20"
        }`}
      >
        <input
          id={id}
          name={id}
          type={isPassword && visible ? "text" : type}
          className="min-h-[48px] w-full bg-transparent px-3.5 text-base text-slate-900 outline-none placeholder:text-slate-400"
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          {...inputProps}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="mr-1 grid h-[44px] w-[44px] shrink-0 place-items-center rounded-lg text-slate-500 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-800"
          >
            {visible ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        )}
      </div>

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-sm text-red-700"
        >
          {error}
        </p>
      )}
    </div>
  );
};

export default FormField;
