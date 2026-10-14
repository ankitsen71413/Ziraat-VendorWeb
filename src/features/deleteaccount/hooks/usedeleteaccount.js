import { useState, useCallback } from "react";
import { DeleteUser, LoginUser } from "../services/deleteaccount.services";

const INVALID_CREDENTIALS_MESSAGE =
  "Invalid credentials. Please enter valid credentials.";

const getErrorMessage = (err, fallback) =>
  err?.response?.data?.message ||
  err?.response?.data?.title ||
  (typeof err?.response?.data === "string" ? err.response.data : null) ||
  fallback;

const useDeleteAccount = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const deleteAccount = useCallback(async ({ mobileNumber, password }) => {
    setIsLoading(true);
    setError("");

    // Step 1: log in with phone + password only
    let session;
    try {
      session = await LoginUser({ mobileNumber, password });
    } catch (err) {
      const status = err?.response?.status;

      if (status === 400 || status === 401 || status === 404) {
        setError(INVALID_CREDENTIALS_MESSAGE);
      } else {
        setError(
          getErrorMessage(err, "Something went wrong. Please try again later."),
        );
      }
      setIsLoading(false);
      return false;
    }

    if (!session?.success || !session?.token || !session?.user) {
      setError(INVALID_CREDENTIALS_MESSAGE);
      setIsLoading(false);
      return false;
    }

    // Step 2: delete using the returned user id + token
    try {
      await DeleteUser(session.user, session.token);
      setIsSuccess(true);
      return true;
    } catch (err) {
      setError(
        getErrorMessage(
          err,
          "We couldn't delete your account. Please try again later.",
        ),
      );
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { deleteAccount, isLoading, isSuccess, error };
};

export default useDeleteAccount;
