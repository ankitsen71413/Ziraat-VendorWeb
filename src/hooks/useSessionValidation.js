import { useEffect, useState } from "react";
import axiosInstance from "@/api/client/axiosInstance";
import { useAuth } from "@/providers/AuthContext";

/**
 * Verifies with the backend that the user behind the stored token still exists
 * and has not been deleted. Clears local session if the backend rejects it.
 */
export function useSessionValidation() {
  const { logoutAll, setVendorId } = useAuth();
  const vendorToken = localStorage.getItem("vendor_token");
  const userToken = localStorage.getItem("user_token");
  const activeToken = vendorToken || userToken;

  const [state, setState] = useState(() => ({
    checking: Boolean(activeToken),
    valid: !activeToken ? false : true,
  }));

  useEffect(() => {
    if (!activeToken) {
      setState({ checking: false, valid: false });
      return;
    }

    let cancelled = false;
    setState((prev) => ({ ...prev, checking: true }));

    axiosInstance
      .get("/api/core/account/validate-session", {
        headers: {
          Authorization: `Bearer ${activeToken}`,
        },
      })
      .then((res) => {
        if (cancelled) return;
        const serverVendorId = res?.data?.vendorId ?? null;
        if (serverVendorId !== null && serverVendorId !== undefined) {
          setVendorId(serverVendorId);
        }
        setState({ checking: false, valid: true });
      })
      .catch((err) => {
        if (cancelled) return;
        const status = err?.response?.status;
        if (status === 401) {
          logoutAll();
          setState({ checking: false, valid: false });
        } else {
          // 404 (endpoint not loaded yet) or network/transient error: don't wipe session
          setState({ checking: false, valid: true });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeToken, logoutAll, setVendorId]);

  return {
    checking: state.checking,
    valid: state.valid,
    vendorToken: localStorage.getItem("vendor_token"),
    userToken: localStorage.getItem("user_token"),
    vendorId: localStorage.getItem("vendor_id"),
  };
}
