import React from "react";

const DeleteAccountSuccess = () => (
  <div role="status" className="mx-auto mt-[12vh] max-w-[480px] text-center">
    <div
      aria-hidden="true"
      className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-800"
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m5 12.5 4.5 4.5L19 7.5" />
      </svg>
    </div>
    <h1 className="mb-3 text-[1.625rem] font-bold leading-tight tracking-tight text-slate-900 md:text-[2rem]">
      Your account has been deleted
    </h1>
    <p className="text-[17px] text-slate-600">
      Your account and its data have been removed. You can close this page. If
      you want to use the app again, you will need to register a new account.
    </p>
  </div>
);

export default DeleteAccountSuccess;
