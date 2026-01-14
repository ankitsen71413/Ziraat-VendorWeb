import { DEFAULT_ROLE } from "@/constants/role";
import { createContext, useContext, useState } from "react";

const RoleContext = createContext(null);

export const RoleProvider = ({ children }) => {
  const [user, setUser] = useState({
    role: DEFAULT_ROLE,
  });

  return (
    <RoleContext.Provider value={{ user, setUser }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRoleContext = () => {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error("useRoleContext must be used within RoleProvider");
  }
  return context;
};
