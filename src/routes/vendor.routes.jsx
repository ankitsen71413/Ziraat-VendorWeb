import { lazy } from "react";
import { Route } from "react-router-dom";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import PublicRoute from "@/components/shared/PublicRoute";
import PublicLayout from "@/layouts/PublicLayout";
import VendorLayout from "@/layouts/VendorLayout";
import DashboardLayout from "@/layouts/DashboardLayout";
import NotFoundPage from "@/features/FAQ/errors/NotFoundPage";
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
const CoverageAreaScreen = lazy(
  () => import("@/features/supplier-registration/screens/CoverageAreaScreen"),
);
import ProductManagement from "@/features/dashboard/farmer-dashboard/pages/ProductManagement";
import SalesManagement from "@/features/dashboard/farmer-dashboard/pages/SalesManagement";
import CreditManagement from "@/features/dashboard/farmer-dashboard/pages/CreditManagement";
import FeeManagement from "@/features/dashboard/farmer-dashboard/pages/FeeManagement";
import ReportAnalystic from "@/features/dashboard/farmer-dashboard/pages/ReportAnalystic";
import OffersPromotion from "@/features/dashboard/farmer-dashboard/pages/OffersPromotion";
import FinancialDashboard from "@/features/dashboard/farmer-dashboard/pages/FinancialDashboard";
import UserManagementPanel from "@/features/dashboard/farmer-dashboard/pages/UserManagementPanel";
import AboutUs from "@/features/about-us/pages/AboutUs";
import VendorMenu from "@/features/vendor/products/pages/VendorMenu";
import VendorHomeScreen from "@/features/vendor/products/pages/VendorHomeScreen";
import SignUp from "@/features/auth/pages/Signup";
import BusinessRoute from "@/components/shared/BusinessRoute";
import ChangePassword from "@/features/vendor/dashboard/pages/changePassword";
import OtpScreen from "@/features/supplier-registration/screens/OtpScreen";
import VendorHomeRoute from "@/layouts/VendorHomeRoute";
import VendorProductRoute from "@/layouts/VendorProductRoute";
import VendorHelpCenter from "@/features/vendor/products/pages/VendorHelpCenter";
import VendorCustomerList from "@/features/vendor/products/pages/VendorCustomerList";
import Terms from "@/features/privacy-policies/pages/Terms";
import PrivacyPolicy from "@/features/privacy-policies/pages/Privacy";
import Faq from "@/features/FAQ/Faq";
import EditBusinessScreen from "@/features/supplier-registration/screens/EditBusinessScreen";
import VerifyOtpPage from "@/features/forgot-password/steps/VerifyOtpStep";
import NotificationPage from "@/features/notification/NotificationPage";
import ForgotPasswordPage from "@/features/forgot-password/ForgotPasswordPage";
import MyOrders from "@/features/vendor/dashboard/pages/MyOrders";
import Customers from "@/features/vendor/customers/Customers";
import CustomerOrders from "@/features/vendor/customers/customerorders/CustomerOrders";
import CustomerDetaitls from "@/features/vendor/customers/customerdetails/CustomerDetaitls";
import CustomerOrderDetails from "@/features/vendor/customers/customerorders/CustomerOrderDetails";
import SingleOrderDetails from "@/features/vendor/dashboard/pages/SingleOrdersDetails";
import SeasonalDiscounts from "@/features/dashboard/farmer-dashboard/pages/SeasonalDiscounts";
import VolumeBasedSchemes from "@/features/dashboard/farmer-dashboard/pages/VolumeBasedSchemes";
import CashOnlySales from "@/features/dashboard/farmer-dashboard/pages/CashOnlySales";
import LoyaltyOffers from "@/features/dashboard/farmer-dashboard/pages/LoyaltyOffers";
import VendorCustomerRoute from "@/layouts/VendorCustomerRoute";
import AllCustomerOrders from "@/features/vendor/customers/customerorders/AllCustomerOrders";
import VendorOffers from "@/features/auth/pages/VendorOffers/Pages/VendorOffers";
import VendorOfferUsage from "@/features/auth/pages/VendorOffers/Pages/OfferUsage";
import OrderNotifications from "@/features/notifications/pages/OrderNotifications";
import VendorMessages from "@/features/vendor/messages/pages/VendorMessages";
import DeleteAccountPage from "@/features/deleteaccount/pages/DeleteAccountPage";
import ExpiredProducts from "@/features/vendor/products/pages/ExpiredProducts";
import OnboardingPaymentPage from "@/features/vendor/onboarding/pages/OnboardingPaymentPage";

const VendorRoutes = [
  <Route element={<PublicRoute />} key="public">
    <Route element={<PublicLayout />}>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/sign-up" element={<SignUp />} />
      <Route path="/sign-up/otp" element={<OtpScreen />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/verify-otp" element={<VerifyOtpPage />} />
      <Route path="/delete-account" element={<DeleteAccountPage />} />
    </Route>
  </Route>,
  <Route element={<BusinessRoute />} key="business">
    <Route path="/bussiness-screen" element={<BusinessScreen />} />
  </Route>,

  <Route element={<ProtectedRoute />} key="vendor">
    <Route element={<VendorLayout />}>
      <Route index element={<VendorHomeRoute />} />

      <Route path="/analytics" element={<VendorHomeScreen />} />
      {/* <Route path="vendor-products" element={<Products />} /> */}
      <Route path="/products" element={<VendorProductRoute />} />
      <Route path="/expired-products" element={<ExpiredProducts />} />
      <Route path="/customers" element={<VendorCustomerRoute />} />
      <Route path="/customer-orders" element={<CustomerOrders />} />
      <Route path="/customer-details" element={<CustomerDetaitls />} />
      <Route
        path="/all-customer-orders/:customerId"
        element={<AllCustomerOrders />}
      />
      <Route
        path="/customer-order-details/:id"
        element={<CustomerOrderDetails />}
      />
      <Route path="/vendor-offers" element={<VendorOffers />} />
      <Route path="/offer-usage" element={<VendorOfferUsage />} />
      <Route path="/editBussiness-screen" element={<EditBusinessScreen />} />
      <Route path="vendor-customer-list" element={<VendorCustomerList />} />
      <Route path="/menu" element={<VendorMenu />} />
      <Route path="/about-us" element={<AboutUs />} />
      <Route path="/messages" element={<VendorMessages />} />
      <Route path="/vendor/help" element={<VendorHelpCenter />} />
      <Route path="/change-password" element={<ChangePassword />} />
      <Route path="/my-orders" element={<MyOrders />} />
      <Route path="/order-notification" element={<OrderNotifications />} />

      <Route
        path="/single-order-details/:id"
        element={<SingleOrderDetails />}
      />
      <Route path="/terms" element={<Terms />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/faq" element={<Faq />} />
      <Route path="/notification" element={<NotificationPage />} />
      <Route path="dashboard" element={<DashboardLayout />}>
        <Route path="weather" element={<ProductManagement />} />
        <Route path="soil" element={<SalesManagement />} />
        <Route path="pest" element={<CreditManagement />} />
        <Route path="resources" element={<FeeManagement />} />
        <Route path="alerts" element={<ReportAnalystic />} />
        <Route path="offers" element={<OffersPromotion />} />
        <Route
          path="offers/seasonal-discounts"
          element={<SeasonalDiscounts />}
        />

        <Route
          path="offers/volume-based-schemes"
          element={<VolumeBasedSchemes />}
        />

        <Route path="offers/cash-only-sales" element={<CashOnlySales />} />

        <Route path="offers/loyalty-offers" element={<LoyaltyOffers />} />
        <Route
          path="vendor-financialdashboard"
          element={<FinancialDashboard />}
        />
        <Route path="user-management" element={<UserManagementPanel />} />
      </Route>
      <Route path="/supplier-profile" element={<VendorProfileScreen />} />
      <Route path="/onboarding-payment" element={<OnboardingPaymentPage />} />
      <Route path="/supplier-coverage-area" element={<CoverageAreaScreen />} />
      <Route path="/license-screen" element={<LicenseScreen />} />
      <Route path="/profile-screen" element={<EditProfileScreen />} />
      <Route path="/product-screen" element={<ProductsScreen />} />
      <Route path="/operations-screen" element={<OperationsScreen />} />
      <Route path="/support-screen" element={<SupportScreen />} />
      <Route path="/finance-screen" element={<FinancialScreen />} />
      <Route path="/bankaccount-screen" element={<BankAccountScreen />} />
    </Route>
  </Route>,

  <Route path="*" element={<NotFoundPage />} key="not-found" />,
];

export default VendorRoutes;
