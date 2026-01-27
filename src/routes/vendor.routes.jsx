import { Route } from "react-router-dom";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import ProtectedLayout from "@/app/layouts/ProtectedLayout";
import VendorHome from "@/features/home/VendorHome";
import NotFoundPage from "@/features/errors/NotFoundPage";
import LoginPage from "@/features/auth/pages/LoginPage";
import SupplierRegistration from "@/features/supplier-registration/SupplierRegistration";
import PublicRoute from "@/components/shared/PublicRoute";
import PublicLayout from "@/app/layouts/PublicLayout";
import VendorProfileScreen from "@/features/supplier-registration/vendorProfileCompletion/VendorProfileScreen";
import BusinessScreen from "@/features/supplier-registration/screens/BusinessScreen";
import LicenseScreen from "@/features/supplier-registration/screens/LicenseScreen";
import EditProfileScreen from "@/features/supplier-registration/screens/EditProfileScreen";
import ProductsScreen from "@/features/supplier-registration/screens/ProductsScreen";
import OperationsScreen from "@/features/supplier-registration/screens/OperationsScreen";
import SupportScreen from "@/features/supplier-registration/screens/SupportScreen";
import FinancialScreen from "@/features/supplier-registration/screens/FinancialScreen";
import BankAccountScreen from "@/features/supplier-registration/screens/BankAccountScreen";

const VendorRoutes = [
  <Route element={<PublicRoute />} key="vendor-protected">
    <Route path="/" element={<PublicLayout />}>
      <Route path="/home" element={<VendorProfileScreen />} />
      <Route path="*" element={<NotFoundPage />} />
       <Route path="/login" element={<VendorProfileScreen />} />
      <Route path="/sign-up" element={<SupplierRegistration />} />
            <Route path="/supplier-profile" element={<VendorProfileScreen />} />
            <Route path="/bussiness-screen" element={<BusinessScreen />} />
                  <Route path="/license-screen" element={<LicenseScreen />} />

                  <Route path="/profile-screen" element={<EditProfileScreen />} />
                        <Route path="/product-screen" element={<ProductsScreen />} />
                              <Route path="/operations-screen" element={<OperationsScreen />} />
                                    <Route path="/support-screen" element={<SupportScreen />} />
                                          <Route path="/finance-screen" element={<FinancialScreen />} />
                                          <Route path="/BankAccount-screen" element={<BankAccountScreen />} />


                              


                  
            
      
    </Route>
  </Route>,
];

export default VendorRoutes;
