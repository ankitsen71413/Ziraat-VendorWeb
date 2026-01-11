import { createContext, useContext, useEffect, useState } from "react";
import { clear, load, save } from "../utils/authStorage";

/**
 * Auth Context
 * Web-only version (localStorage based)
 */

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [userToken, setUserTokenState] = useState(null);
  const [vendorToken, setVendorTokenState] = useState(null);

  const [userId, setUserIdState] = useState(null);
  const [vendorId, setVendorIdState] = useState(null);

  const [userTokenExp, setUserTokenExpState] = useState(null);

  const [userProfileId, setUserProfileIdState] = useState(null);
  const [vendorProfileId, setVendorProfileIdState] = useState(null);

  const [roleMode, setRoleModeState] = useState("farmer");
  const [initialized, setInitialized] = useState(false);

  // ---------------- AUTO LOGOUT ----------------
  useEffect(() => {
    if (!userTokenExp) return;

    const expTime = new Date(userTokenExp).getTime();
    const timeout = expTime - Date.now();

    if (timeout <= 0) {
      logoutUser();
      return;
    }

    const timer = setTimeout(() => logoutUser(), timeout);
    return () => clearTimeout(timer);
  }, [userTokenExp]);

  // ---------------- LOAD STORED VALUES ----------------
  useEffect(() => {
    (async () => {
      const storedToken = await load("user_token");
      const storedUserId = await load("user_id");
      const storedExp = await load("user_token_exp");

      // Clear expired token
      if (storedExp && new Date(storedExp).getTime() < Date.now()) {
        await clear("user_token");
        await clear("user_id");
        await clear("user_token_exp");
      } else {
        setUserTokenState(storedToken);
        setUserIdState(storedUserId ? Number(storedUserId) : null);
        setUserTokenExpState(storedExp || null);
      }

      setInitialized(true);
    })();
  }, []);

  // ---------------- SETTERS ----------------
  const setUserToken = async (token) => {
    if (token) await save("user_token", token);
    else await clear("user_token");

    setUserTokenState(token);
  };

  const setUserTokenExp = async (exp) => {
    if (exp) await save("user_token_exp", exp);
    else await clear("user_token_exp");

    setUserTokenExpState(exp);
  };

  const setUserId = async (v) => {
    if (v !== null) await save("user_id", String(v));
    else await clear("user_id");

    setUserIdState(v);
  };

  const setVendorToken = (token) => {
    setVendorTokenState(token);
  };

  const setVendorId = (v) => {
    setVendorIdState(v);
  };

  const setUserProfileId = (v) => setUserProfileIdState(v);
  const setVendorProfileId = (v) => setVendorProfileIdState(v);

  const setRoleMode = (mode) => setRoleModeState(mode);

  // ---------------- LOGOUT ----------------
  const logoutUser = async () => {
    await clear("user_token");
    await clear("user_id");
    await clear("user_token_exp");

    setUserTokenState(null);
    setUserIdState(null);
    setUserTokenExpState(null);
    setUserProfileIdState(null);
  };

  const logoutVendor = () => {
    setVendorTokenState(null);
    setVendorIdState(null);
    setVendorProfileIdState(null);
  };

  const logoutAll = async () => {
    await logoutUser();
    logoutVendor();
  };

  return (
    <AuthContext.Provider
      value={{
        userToken,
        vendorToken,
        userTokenExp,

        userId,
        vendorId,
        userProfileId,
        vendorProfileId,

        roleMode,
        initialized,

        setUserToken,
        setVendorToken,
        setUserTokenExp,

        setUserId,
        setVendorId,

        setUserProfileId,
        setVendorProfileId,

        setRoleMode,

        logoutUser,
        logoutVendor,
        logoutAll,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ---------------- HOOK ----------------
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
};
