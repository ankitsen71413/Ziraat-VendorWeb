import React from "react";
import useDeleteAccount from "../hooks/usedeleteaccount";
import DeleteAccountInfo from "../components/Deleteacountinfo";
import DeleteAccountForm from "../components/DeleteAccountForm";
import DeleteAccountSuccess from "../components/Deleteaccountsuccess";

const DeleteAccountPage = () => {
  const { deleteAccount, isLoading, isSuccess, error } = useDeleteAccount();

  return (
    <main className="min-h-screen bg-[#f5f6f3] px-4 pb-10 pt-7 font-sans text-slate-900 md:px-5 md:py-12">
      {isSuccess ? (
        <DeleteAccountSuccess />
      ) : (
        <div className="mx-auto grid max-w-[980px] items-start gap-7 md:gap-14 lg:grid-cols-[1fr_440px]">
          <DeleteAccountInfo />
          <DeleteAccountForm
            onSubmit={deleteAccount}
            isLoading={isLoading}
            serverError={error}
          />
        </div>
      )}
    </main>
  );
};

export default DeleteAccountPage;
