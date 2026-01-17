import { Route } from "react-router-dom";
import { lazy } from "react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import UserOrderPage from "@/features/orders/userOrders/pages/UserOrdersPage";
import OrderDetailsPage from "@/features/orders/orderDetails/pages/OrderDetailsPage";
import DashboardLayout from "@/app/layouts/DashboardLayout";
import ProtectedLayout from "@/app/layouts/ProtectedLayout";


import OrchardRegistration from "@/features/orchard-registration/OrchardRegistration";


import SupplierProfileCompletion from "@/features/suppliers/pages/SupplierProfileCompletion";
import FarmerProfileCompletion from "@/features/farmers/pages/FarmerProfileCompletion";
import Faq from "@/features/FAQ/Faq";
import FarmingTechniques from "@/features/farming-techniques/FarmingTechniques";
import CropProtectionPage from "@/features/Protection-info/pages/ProtectionInfo";
<<<<<<< HEAD
import VenderOnboarding from "@/features/dashboard/farmer-dashboard/pages/VenderOnboarding";
import ProductMangement from "@/features/dashboard/farmer-dashboard/pages/ProductManagement";
import SalesManagement from "@/features/dashboard/farmer-dashboard/pages/SalesManagement";
import CreditManagement from "@/features/dashboard/farmer-dashboard/pages/CreditManagement";
import FeeManagement from "@/features/dashboard/farmer-dashboard/pages/FeeManagement";
import LogisticManagement from "@/features/dashboard/farmer-dashboard/pages/LogisticManagement";
import Notifications from "@/features/dashboard/farmer-dashboard/pages/Notifications";
import ReportAnalystic from "@/features/dashboard/farmer-dashboard/pages/ReportAnalystic";
import OffersPromotion from "@/features/dashboard/farmer-dashboard/pages/OffersPromotion";
import UserManagementPanel from "@/features/dashboard/farmer-dashboard/pages/UserManagementPanel";
import FinancialDashboard from "@/features/dashboard/farmer-dashboard/pages/FinancialDashboard";
=======
import VendorProfileScreen from "@/features/supplier-registration/vendorProfileCompletion/VendorProfileScreen";
import BusinessScreen from "@/features/supplier-registration/screens/BusinessScreen";
import FinancialScreen from "@/features/supplier-registration/screens/FinancialScreen";
import OperationsScreen from "@/features/supplier-registration/screens/OperationsScreen";
import ProductCard from "@/features/orders/orderDetails/components/ProductCard";
import { Support } from "@mui/icons-material";
import SupportScreen from "@/features/supplier-registration/screens/SupportScreen";
import LicenseScreen from "@/features/supplier-registration/screens/LicenseScreen";
import ProductsScreen from "@/features/supplier-registration/screens/ProductsScreen";
import Layout from "@/app/layouts";
>>>>>>> 1c03fcc19c812d3b7dd12442f562f930159f24c8

// const SupplierRegistration = lazy(
//   () => import("@/features/supplier-registration/SupplierRegistration")
// );
const IndexPage = lazy(() => import("@/features/IndexPage"));
const CompanyDetails = lazy(
  () => import("@/features/privacy-policies/pages/CompanyDetails")
);
const CropInformation = lazy(
  () => import("@/features/crop-information/pages/CropInformation")
);
const Products = lazy(() => import("@/features/add-products/pages/Products"));
const AgricultureHelpCenter = lazy(
  () => import("@/features/help-center/pages/HelpCenter")
);
const AboutUs = lazy(() => import("@/features/about-us/pages/AboutUs"));
const Privacy = lazy(() => import("@/features/privacy-policies/pages/Privacy"));
const Sitemap = lazy(() => import("@/features/privacy-policies/pages/Sitemap"));
const Terms = lazy(() => import("@/features/privacy-policies/pages/Terms"));
const WeatherPage = lazy(
  () => import("@/features/weather-info/pages/WeatherPage")
);
const PlacesPage = lazy(() => import("@/features/places/pages/PlacesPage"));
const PlacesFormPage = lazy(
  () => import("@/features/places/pages/PlacesFormPage")
);
const PlacePage = lazy(() => import("@/features/places/pages/PlacePage"));
const BookingsPage = lazy(
  () => import("@/features/bookings/pages/BookingsPage")
);
const Wishlist = lazy(() => import("@/features/wishlist/pages/WishListPage"));
const TalkWithExpert = lazy(
  () => import("@/features/talk-with-expert/pages/TalkWithExpert")
);
const CartPage = lazy(() => import("@/features/cart/pages/CartPage"));
const SupplierProfilePage = lazy(
  () => import("@/features/suppliers/pages/SupplierProfilePage")
);
const SingleBookedPlace = lazy(
  () => import("@/features/bookings/pages/SingleBookedPlace")
);
const NotFoundPage = lazy(() => import("@/features/errors/NotFoundPage"));
const SupplierLogin = lazy(() => import("@/features/auth/pages/SupplierLogin"));
const FarmerProfilePage = lazy(
  () => import("@/features/farmers/pages/FarmerProfilePage")
);
const OrchardsPage = lazy(
  () => import("@/features/orchards/pages/OrchardsPage")
);
const SingleOrchardDetails = lazy(
  () => import("@/features/orchards/pages/SingleOrchardDetails")
);
const SprayPage = lazy(() => import("@/features/spray/pages/SprayPage"));
const Harvest = lazy(() => import("@/features/Harvest/Pages/Harvest"));
const SupplierProductPage = lazy(
  () => import("@/features/suppliers/pages/SupplierProductPage")
);

const OrderHistoryPage = lazy(
  () => import("../features/orders/orderHistory/pages/orderHistoryPage")
);

export default [
  <Route element={<ProtectedRoute />} key="protected">
    <Route path="/" element={<ProtectedLayout />}>
      {/* <Route path="/supplier-register" element={<SupplierRegistration />} /> */}
      <Route path="/FAQ" element={<Faq />} />
      <Route
        path="/resources/farming-techniques"
        element={<FarmingTechniques />}
      />
      <Route path="/harvest" element={<Harvest />} />
      <Route path="/home" element={<IndexPage />} />
      <Route path="/company-details" element={<CompanyDetails />} />
      <Route path="/farmer-profile" element={<FarmerProfilePage />} />
      <Route
        path="/farmer-profile-completion"
        element={<FarmerProfileCompletion />}
      />
      <Route path="/resources/crop-information" element={<CropInformation />} />
      <Route
        path="/resources/crop-protection"
        element={<CropProtectionPage />}
      />
      <Route path="/help-center" element={<AgricultureHelpCenter />} />
      <Route path="/orchard-registration" element={<OrchardRegistration />} />
      <Route path="/orchards" element={<OrchardsPage />} />
      <Route path="/orchards/:id" element={<SingleOrchardDetails />} />
      <Route path="/supplier-login" element={<SupplierLogin />} />

      {/* <Route path="/about-us" element={<AboutUs />} /> */}
      <Route path="/about-us" element={<AboutUs />} />
      <Route path="/add-products" element={<Products />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/sitemap" element={<Sitemap />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/resources/weather" element={<WeatherPage />} />
      <Route path="/account/places" element={<PlacesPage />} />
      <Route path="/account/places/new" element={<PlacesFormPage />} />
      <Route path="/account/places/:id" element={<PlacesFormPage />} />
      <Route path="/place/:id" element={<PlacePage />} />
      <Route path="/account/bookings" element={<BookingsPage />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/talk-with-expert" element={<TalkWithExpert />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/supplier-profile" element={<VendorProfileScreen />} />

      {/* <Route path="/bussiness-screen" element={<BusinessScreen />} /> */}

      <Route path="/finance-screen" element={<FinancialScreen />} />

      <Route path="/license-screen" element={<LicenseScreen />} />

      <Route path="/operations-screen" element={<OperationsScreen />} />

      <Route path="/product-screen" element={<ProductsScreen />} />

      <Route path="/support-screen" element={<SupportScreen />} />

      <Route
        path="/supplier-profile-completion"
        element={<SupplierProfileCompletion />}
      />
      <Route path="/spray" element={<SprayPage />} />
      <Route path="/supplier-product" element={<SupplierProductPage />} />
      <Route path="/account/bookings/:id" element={<SingleBookedPlace />} />
      <Route path="*" element={<NotFoundPage />} />
      <Route path="/orders" element={<OrderHistoryPage />} />
      <Route path="/user-orders/:id" element={<UserOrderPage />} />
      <Route path="/order-details/:id" element={<OrderDetailsPage />} />
    </Route>
  </Route>,
  <Route path="/dashboard" element={<DashboardLayout />}>
    
    <Route path="orchard" element={<VenderOnboarding />} />
    <Route path="weather" element={<ProductMangement/>} />
    <Route path="soil" element={<SalesManagement/>} />
    <Route path="pest" element={<CreditManagement/>} />
    <Route path="resources" element={<FeeManagement/>} />
    <Route path="financial" element={<LogisticManagement />} />
    <Route path="knowledge" element={<Notifications />} />
    <Route path="alerts" element={<ReportAnalystic />} />
    <Route path="offers" element={<OffersPromotion />} />
    <Route path="vendor-financialdashboard" element={<FinancialDashboard />} />
 
    <Route path="user-management" element={<UserManagementPanel />} />  
  </Route>,
];
