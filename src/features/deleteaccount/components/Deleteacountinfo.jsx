import React from "react";

const items = [
  "Your profile, phone number and email address",
  "Your business details, products and offers",
  "Your order history and customer records",
  "Your saved notifications and preferences",
];

const DeleteAccountInfo = () => (
  <aside>
    <h1 className="mb-3 text-[1.625rem] font-bold leading-tight tracking-tight text-slate-900 md:text-[2rem]">
      Delete your account
    </h1>
    <p className="mb-6 max-w-[52ch] text-[17px] text-slate-600 md:mb-8">
      Use this page to permanently delete your account and the data linked to
      it. Enter the details of the account you want to remove, then confirm with
      your password.
    </p>

    <h2 className="mb-3 text-[17px] font-semibold text-slate-900">
      What gets deleted
    </h2>
    <ul className="mb-7">
      {items.map((item) => (
        <li
          key={item}
          className="relative border-b border-slate-200 py-2 pl-6 text-slate-800"
        >
          <span className="absolute left-0.5 top-[17px] h-2 w-2 rounded-full bg-red-700" />
          {item}
        </li>
      ))}
    </ul>

    <div className="rounded-r-lg border-l-4 border-red-700 bg-red-50 px-4 py-3.5 text-[15px] text-slate-800">
      <strong>This cannot be undone.</strong> If you use both the customer and
      vendor sides of the app, both are removed. You will need to register again
      to use the app in future.
    </div>
  </aside>
);

export default DeleteAccountInfo;
