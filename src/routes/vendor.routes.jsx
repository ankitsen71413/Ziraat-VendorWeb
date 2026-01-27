import { Route } from "react-router-dom";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import ProtectedLayout from "@/app/layouts/ProtectedLayout";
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

import Products from "@/features/add-products/pages/Products";
import VendorSettings from "@/features/vendor-dashboard/pages/VendorSettings";
import AllProductList from "@/features/vendor-dashboard/pages/AllProductList";
import AddedProducts from "@/features/vendor-dashboard/pages/AddedProducts";
import VendorCustomerList from "@/features/vendor-dashboard/pages/VendorCustomerList";
import VendorLayout from "@/app/layouts/VendorLayout";
import VendorHome from "@/features/vendor-dashboard/pages";
import DashboardLayout from "@/app/layouts/DashboardLayout";
import ProductManagement from "@/features/dashboard/farmer-dashboard/pages/ProductManagement";
import SalesManagement from "@/features/dashboard/farmer-dashboard/pages/SalesManagement";
import CreditManagement from "@/features/dashboard/farmer-dashboard/pages/CreditManagement";
import FeeManagement from "@/features/dashboard/farmer-dashboard/pages/FeeManagement";
import ReportAnalystic from "@/features/dashboard/farmer-dashboard/pages/ReportAnalystic";
import OffersPromotion from "@/features/dashboard/farmer-dashboard/pages/OffersPromotion";
import FinancialDashboard from "@/features/dashboard/farmer-dashboard/pages/FinancialDashboard";
import UserManagementPanel from "@/features/dashboard/farmer-dashboard/pages/UserManagementPanel";
import VendorHelpCenter from "@/features/vendor-dashboard/pages/VendorHelpCenter";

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


                              


                  
            
      
  <Route element={<VendorLayout />}>
    <Route element={<PublicRoute />} key="vendor-protected">
      <Route path="/" element={<PublicLayout />}>
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/sign-up" element={<SupplierRegistration />} />
        <Route path="/vendor-products" element={<Products />} />
        <Route path="/vendorSettings" element={<VendorSettings />} />
        <Route path="/" element={<VendorHome />} />
        <Route path="/vendorCustomerList" element={<VendorCustomerList />} />
        <Route path="/AllProductList" element={<AllProductList />} />
        <Route path="/products" element={<AddedProducts />} />
        <Route path="/settings" element={<VendorSettings />} />
        <Route path="/vendor/help" element={<VendorHelpCenter />} />
      </Route>
      <Route path="/dashboard" element={<DashboardLayout />}>
        {/* <Route path="orchard" element={<VenderOnboarding />} /> */}
        <Route path="weather" element={<ProductManagement />} />
        <Route path="soil" element={<SalesManagement />} />
        <Route path="pest" element={<CreditManagement />} />
        <Route path="resources" element={<FeeManagement />} />
        {/* <Route path="financial" element={< />} /> */}
        {/* <Route path="knowledge" element={<Notifications />} /> */}
        <Route path="alerts" element={<ReportAnalystic />} />
        <Route path="offers" element={<OffersPromotion />} />
        <Route
          path="vendor-financialdashboard"
          element={<FinancialDashboard />}
        />

        <Route path="user-management" element={<UserManagementPanel />} />
      </Route>
      ,
    </Route>
    ,
  </Route>,
];

export default VendorRoutes;
