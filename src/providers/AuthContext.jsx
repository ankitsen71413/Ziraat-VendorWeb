// import { createContext, useContext, useEffect, useState } from "react";

// /* -----------------------------------------
//    LocalStorage Helpers (same logic as before)
// ------------------------------------------ */
// const save = (key, value) => {
//   if (value !== null) localStorage.setItem(key, value);
// };

// const load = (key) => {
//   return localStorage.getItem(key);
// };

// const clear = (key) => {
//   localStorage.removeItem(key);
// };

// /* -----------------------------------------
//    Context
// ------------------------------------------ */
// const AuthContext = createContext(null);

// /* -----------------------------------------
//    Provider
// ------------------------------------------ */
// export const AuthProvider = ({ children }) => {
//   const [userToken, setUserTokenState] = useState(null);
//   const [vendorToken, setVendorTokenState] = useState(null);

//   const [userId, setUserIdState] = useState(null);
//   const [vendorId, setVendorIdState] = useState(null);
//   const [userTokenExp, setUserTokenExpState] = useState(null);

//   const [userProfileId, setUserProfileIdState] = useState(null);
//   const [vendorProfileId, setVendorProfileIdState] = useState(null);

//   const [roleMode, setRoleModeState] = useState("farmer");
//   const [initialized, setInitialized] = useState(false);

//   /* -----------------------------------------
//      AUTO LOGOUT
//   ------------------------------------------ */
//   useEffect(() => {
//     if (!userTokenExp) return;

//     const expTime = new Date(userTokenExp).getTime();
//     const timeout = expTime - Date.now();

//     if (timeout <= 0) {
//       logoutUser();
//       return;
//     }

//     const timer = setTimeout(() => logoutUser(), timeout);
//     return () => clearTimeout(timer);
//   }, [userTokenExp]);

//   /* -----------------------------------------
//      LOAD FROM LOCAL STORAGE
//   ------------------------------------------ */
//   useEffect(() => {
//     const storedToken = load("user_token");
//     const storedUserId = load("user_id");
//     const storedExp = load("user_token_exp");

//     if (storedExp && new Date(storedExp).getTime() < Date.now()) {
//       clear("user_token");
//       clear("user_id");
//       clear("user_token_exp");
//     } else {
//       setUserTokenState(storedToken);
//       setUserIdState(storedUserId ? Number(storedUserId) : null);
//       setUserTokenExpState(storedExp);
//     }

//     setInitialized(true);
//   }, []);

//   /* -----------------------------------------
//      SETTERS
//   ------------------------------------------ */
//   const setUserToken = (token) => {
//     if (token) save("user_token", token);
//     else clear("user_token");

//     setUserTokenState(token);
//   };

//   const setUserTokenExp = (exp) => {
//     if (exp) save("user_token_exp", exp);
//     else clear("user_token_exp");

//     setUserTokenExpState(exp);
//   };

//   const setUserId = (v) => {
//     if (v !== null) save("user_id", String(v));
//     else clear("user_id");

//     setUserIdState(v);
//   };

//   const setVendorToken = (token) => {
//     setVendorTokenState(token);
//   };

//   const setVendorId = (v) => {
//     setVendorIdState(v);
//   };

//   const setUserProfileId = (v) => setUserProfileIdState(v);
//   const setVendorProfileId = (v) => setVendorProfileIdState(v);
//   const setRoleMode = (mode) => setRoleModeState(mode);

//   /* -----------------------------------------
//      LOGOUTS
//   ------------------------------------------ */
//   const logoutUser = () => {
//     clear("user_token");
//     clear("user_id");
//     clear("user_token_exp");

//     setUserTokenState(null);
//     setUserIdState(null);
//     setUserTokenExpState(null);
//     setUserProfileIdState(null);
//   };

//   const logoutVendor = () => {
//     setVendorTokenState(null);
//     setVendorIdState(null);
//     setVendorProfileIdState(null);
//   };

//   const logoutAll = () => {
//     logoutUser();
//     logoutVendor();
//   };

//   /* -----------------------------------------
//      Provider
//   ------------------------------------------ */
//   return (
//     <AuthContext.Provider
//       value={{
//         userToken,
//         vendorToken,
//         userTokenExp,
//         userId,
//         vendorId,
//         userProfileId,
//         vendorProfileId,
//         roleMode,
//         initialized,
//         setUserToken,
//         setUserTokenExp,
//         setUserId,
//         setVendorToken,
//         setVendorId,
//         setUserProfileId,
//         setVendorProfileId,
//         setRoleMode,
//         logoutUser,
//         logoutVendor,
//         logoutAll,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

// /* -----------------------------------------
//    Hook
// ------------------------------------------ */
// export const useAuth = () => {
//   const ctx = useContext(AuthContext);
//   if (!ctx) throw new Error("useAuth must be used within AuthProvider");
//   return ctx;
// };
import { createContext, useContext, useEffect, useState } from "react";

/* -----------------------------------------
   LocalStorage Helpers
------------------------------------------ */
const save = (key, value) => {
  if (value !== null) localStorage.setItem(key, value);
};

const load = (key) => {
  return localStorage.getItem(key);
};

const clear = (key) => {
  localStorage.removeItem(key);
};

/* -----------------------------------------
   Context
------------------------------------------ */
const AuthContext = createContext(null);

/* -----------------------------------------
   Provider
------------------------------------------ */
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

  /* -----------------------------------------
     AUTO LOGOUT (USER)
  ------------------------------------------ */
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

  /* -----------------------------------------
     LOAD FROM LOCAL STORAGE
  ------------------------------------------ */
  useEffect(() => {
    // USER
    const storedUserToken = load("user_token");
    const storedUserId = load("user_id");
    const storedUserExp = load("user_token_exp");

    // VENDOR
    const storedVendorToken = load("vendor_token");
    const storedVendorId = load("vendor_id");

    // USER TOKEN EXPIRY CHECK
    if (storedUserExp && new Date(storedUserExp).getTime() < Date.now()) {
      clear("user_token");
      clear("user_id");
      clear("user_token_exp");
    } else {
      setUserTokenState(storedUserToken);
      setUserIdState(storedUserId ? Number(storedUserId) : null);
      setUserTokenExpState(storedUserExp);
    }

    // VENDOR
    setVendorTokenState(storedVendorToken);
    setVendorIdState(storedVendorId ? Number(storedVendorId) : null);

    setInitialized(true);
  }, [userId]);

  /* -----------------------------------------
     SETTERS (Persisted)
  ------------------------------------------ */
  const setUserToken = (token) => {
    if (token) save("user_token", token);
    else clear("user_token");

    setUserTokenState(token);
  };

  const setUserTokenExp = (exp) => {
    if (exp) save("user_token_exp", exp);
    else clear("user_token_exp");

    setUserTokenExpState(exp);
  };

  const setUserId = (v) => {
    if (v !== null) save("user_id", String(v));
    else clear("user_id");

    setUserIdState(v);
  };

  const setVendorToken = (token) => {
    if (token) save("vendor_token", token);
    else clear("vendor_token");

    setVendorTokenState(token);
  };

  const setVendorId = (v) => {
    if (v !== null) save("vendor_id", String(v));
    else clear("vendor_id");

    setVendorIdState(v);
  };

  const setUserProfileId = (v) => setUserProfileIdState(v);
  const setVendorProfileId = (v) => setVendorProfileIdState(v);
  const setRoleMode = (mode) => setRoleModeState(mode);

  /* -----------------------------------------
     LOGOUTS
  ------------------------------------------ */
  const logoutUser = () => {
    clear("user_token");
    clear("user_id");
    clear("user_token_exp");

    setUserTokenState(null);
    setUserIdState(null);
    setUserTokenExpState(null);
    setUserProfileIdState(null);
  };

  const logoutVendor = () => {
    clear("vendor_token");
    clear("vendor_id");

    setVendorTokenState(null);
    setVendorIdState(null);
    setVendorProfileIdState(null);
  };

  const logoutAll = () => {
    logoutUser();
    logoutVendor();
  };

  /* -----------------------------------------
     Provider
  ------------------------------------------ */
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
        setUserTokenExp,
        setUserId,
        setVendorToken,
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

/* -----------------------------------------
   Hook
------------------------------------------ */
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
