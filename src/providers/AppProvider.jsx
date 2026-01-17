import React from "react";
import { UserProvider } from "./UserProvider";
// import { PlaceProvider } from "./PlaceProvider";
import { WishListProvider } from "./WishListProvider";
import { CartListProvider } from "./CartListProvider";
import { FarmerProvider } from "./FarmerProvider";
import { SupplierProvider } from "./SupplierProvider";
import AppQueryClientProvider from "./QueryClientProvider";
import { AuthProvider } from "./AuthContext";
import { RoleProvider } from "@/providers/RoleContext";

function AppProvider({ children }) {
  return (
    <AppQueryClientProvider>
      <UserProvider>
        <SupplierProvider>
          <FarmerProvider>
            {/* <PlaceProvider> */}
            <CartListProvider>
              <AuthProvider>
                <RoleProvider>
                  <WishListProvider>{children}</WishListProvider>
                </RoleProvider>
              </AuthProvider>
            </CartListProvider>
            {/* </PlaceProvider> */}
          </FarmerProvider>
        </SupplierProvider>
      </UserProvider>
    </AppQueryClientProvider>
  );
}

export default AppProvider;
