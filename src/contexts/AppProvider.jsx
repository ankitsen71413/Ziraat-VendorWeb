import { AuthProvider } from "../providers/AuthContext";
import { OrchardProvider } from "./OrchardContext";
import AppQueryClientProvider from "./QueryClientProvider";
import { RoleContext } from "./RoleContext";

function AppProvider({ children }) {
  return (
    <AppQueryClientProvider>
      <AuthProvider>
        <OrchardProvider>
          <RoleContext>{children}</RoleContext>
        </OrchardProvider>
      </AuthProvider>
    </AppQueryClientProvider>
  );
}

export default AppProvider;
