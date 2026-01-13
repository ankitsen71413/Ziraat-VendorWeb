import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const RoleContext = ({ children }) => {
  const [user, setUser] = useState({
    role: "user",
  });

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
