import { Route } from "react-router-dom";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import PublicRoute from "@/components/shared/PublicRoute";
import PublicLayout from "@/app/layouts/PublicLayout";
import VendorLayout from "@/app/layouts/VendorLayout";
import DashboardLayout from "@/app/layouts/DashboardLayout";
import NotFoundPage from "@/features/errors/NotFoundPage";
import LoginPage from "@/features/auth/pages/LoginPage";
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
import AddedProducts from "@/features/vendor-dashboard/pages/AddedProducts";
import VendorCustomerList from "@/features/vendor-dashboard/pages/VendorCustomerList";
import VendorHelpCenter from "@/features/vendor-dashboard/pages/VendorHelpCenter";
import ProductManagement from "@/features/dashboard/farmer-dashboard/pages/ProductManagement";
import SalesManagement from "@/features/dashboard/farmer-dashboard/pages/SalesManagement";
import CreditManagement from "@/features/dashboard/farmer-dashboard/pages/CreditManagement";
import FeeManagement from "@/features/dashboard/farmer-dashboard/pages/FeeManagement";
import ReportAnalystic from "@/features/dashboard/farmer-dashboard/pages/ReportAnalystic";
import OffersPromotion from "@/features/dashboard/farmer-dashboard/pages/OffersPromotion";
import FinancialDashboard from "@/features/dashboard/farmer-dashboard/pages/FinancialDashboard";
import UserManagementPanel from "@/features/dashboard/farmer-dashboard/pages/UserManagementPanel";
import AboutUs from "@/features/about-us/pages/AboutUs";
import VendorMenu from "@/features/vendor-dashboard/pages/VendorMenu";
import VendorHomeScreen from "@/features/vendor-dashboard/pages/VendorHomeScreen";
import SignUp from "@/features/auth/pages/Signup";
import BusinessRoute from "@/components/shared/BusinessRoute";
import EditBusinessScreen from "@/features/supplier-registration/screens/EditBusinessScreen";
import PrivacyPolicy from "@/features/privacy-policies/pages/Privacy";
import Terms from "@/features/privacy-policies/pages/Terms";
import Faq from "@/features/FAQ/Faq";
import VendorProductRoute from "@/app/layouts/VendorProductRoute";
import VendorHomeRoute from "@/app/layouts/VendorHomeRoute";
import OtpScreen from "@/features/supplier-registration/screens/OtpScreen";

const VendorRoutes = [
  <Route element={<PublicRoute />} key="public">
    <Route element={<PublicLayout />}>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/sign-up" element={<SignUp />} />
      <Route path="/sign-up/otp" element={<OtpScreen />} />
    </Route>
  </Route>,
  <Route element={<BusinessRoute />} key="business">
    <Route path="/bussiness-screen" element={<BusinessScreen />} />
    {/* <Route path="/login" element={<LoginPage />} /> */}
  </Route>,

  <Route element={<ProtectedRoute />} key="vendor">
    <Route element={<VendorLayout />}>
      <Route index element={<VendorHomeRoute />} />

      <Route path="/analytics" element={<VendorHomeScreen />} />
      <Route path="vendor-products" element={<Products />} />
      <Route path="/products" element={<VendorProductRoute />} />
      <Route path="vendor-customer-list" element={<VendorCustomerList />} />
      <Route path="/menu" element={<VendorMenu />} />
      <Route path="/about-us" element={<AboutUs />} />
      <Route path="/vendor/help" element={<VendorHelpCenter />} />
      <Route path="/editBussiness-screen" element={<EditBusinessScreen />} />

      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/faq" element={<Faq />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/help-center" element={<VendorHelpCenter />} />

      {/* 📊 Dashboard */}
      <Route path="dashboard" element={<DashboardLayout />}>
        <Route path="weather" element={<ProductManagement />} />
        <Route path="soil" element={<SalesManagement />} />
        <Route path="pest" element={<CreditManagement />} />
        <Route path="resources" element={<FeeManagement />} />
        <Route path="alerts" element={<ReportAnalystic />} />
        <Route path="offers" element={<OffersPromotion />} />
        <Route
          path="vendor-financialdashboard"
          element={<FinancialDashboard />}
        />
        <Route path="user-management" element={<UserManagementPanel />} />
      </Route>
      <Route path="/supplier-profile" element={<VendorProfileScreen />} />
      <Route path="/license-screen" element={<LicenseScreen />} />
      <Route path="/profile-screen" element={<EditProfileScreen />} />
      <Route path="/product-screen" element={<ProductsScreen />} />
      <Route path="/operations-screen" element={<OperationsScreen />} />
      <Route path="/support-screen" element={<SupportScreen />} />
      <Route path="/finance-screen" element={<FinancialScreen />} />
      <Route path="/bankaccount-screen" element={<BankAccountScreen />} />
    </Route>
  </Route>,

  // ❌ Not Found
  <Route path="*" element={<NotFoundPage />} key="not-found" />,
];

export default VendorRoutes;
