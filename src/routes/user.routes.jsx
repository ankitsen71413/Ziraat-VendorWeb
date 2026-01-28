import { Route } from "react-router-dom";
import { lazy } from "react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import ProtectedLayout from "@/app/layouts/ProtectedLayout";
import Layout from "@/app/layouts";
import UserHome from "@/features/home/UserHome";
import PublicRoute from "@/components/shared/PublicRoute";
import PublicLayout from "@/app/layouts/PublicLayout";
import LoginPage from "@/features/auth/pages/LoginPage";
import SupplierRegistration from "@/features/supplier-registration/SupplierRegistration";

/* ===== Lazy Pages ===== */
const CompanyDetails = lazy(
  () => import("@/features/privacy-policies/pages/CompanyDetails"),
);
const CropInformation = lazy(
  () => import("@/features/crop-information/pages/CropInformation"),
);
const AgricultureHelpCenter = lazy(
  () => import("@/features/help-center/pages/HelpCenter"),
);
const AboutUs = lazy(() => import("@/features/about-us/pages/AboutUs"));
const Privacy = lazy(() => import("@/features/privacy-policies/pages/Privacy"));
const Sitemap = lazy(() => import("@/features/privacy-policies/pages/Sitemap"));
const Terms = lazy(() => import("@/features/privacy-policies/pages/Terms"));
const WeatherPage = lazy(
  () => import("@/features/weather-info/pages/WeatherPage"),
);
const PlacesPage = lazy(() => import("@/features/places/pages/PlacesPage"));
const PlacesFormPage = lazy(
  () => import("@/features/places/pages/PlacesFormPage"),
);
const PlacePage = lazy(() => import("@/features/places/pages/PlacePage"));
const BookingsPage = lazy(
  () => import("@/features/bookings/pages/BookingsPage"),
);
const Wishlist = lazy(() => import("@/features/wishlist/pages/WishListPage"));
const TalkWithExpert = lazy(
  () => import("@/features/talk-with-expert/pages/TalkWithExpert"),
);
const CartPage = lazy(() => import("@/features/cart/pages/CartPage"));
const SingleBookedPlace = lazy(
  () => import("@/features/bookings/pages/SingleBookedPlace"),
);
const NotFoundPage = lazy(() => import("@/features/errors/NotFoundPage"));
const FarmerProfilePage = lazy(
  () => import("@/features/farmers/pages/FarmerProfilePage"),
);
const FarmerProfileCompletion = lazy(
  () => import("@/features/farmers/pages/FarmerProfileCompletion"),
);
const OrchardsPage = lazy(
  () => import("@/features/orchards/pages/OrchardsPage"),
);
const SingleOrchardDetails = lazy(
  () => import("@/features/orchards/pages/SingleOrchardDetails"),
);
const SprayPage = lazy(() => import("@/features/spray/pages/SprayPage"));
const Harvest = lazy(() => import("@/features/Harvest/Pages/Harvest"));

/* ===== Orders ===== */
const OrderHistoryPage = lazy(
  () => import("@/features/orders/orderHistory/pages/orderHistoryPage"),
);
const UserOrderPage = lazy(
  () => import("@/features/orders/userOrders/pages/UserOrdersPage"),
);
const OrderDetailsPage = lazy(
  () => import("@/features/orders/orderDetails/pages/OrderDetailsPage"),
);

/* ===== Dashboard ===== */
const VenderOnboarding = lazy(
  () => import("@/features/dashboard/farmer-dashboard/pages/VenderOnboarding"),
);
const ProductManagement = lazy(
  () => import("@/features/dashboard/farmer-dashboard/pages/ProductManagement"),
);
const SalesManagement = lazy(
  () => import("@/features/dashboard/farmer-dashboard/pages/SalesManagement"),
);
const CreditManagement = lazy(
  () => import("@/features/dashboard/farmer-dashboard/pages/CreditManagement"),
);
const FeeManagement = lazy(
  () => import("@/features/dashboard/farmer-dashboard/pages/FeeManagement"),
);
const LogisticManagement = lazy(
  () =>
    import("@/features/dashboard/farmer-dashboard/pages/LogisticManagement"),
);
const Notifications = lazy(
  () => import("@/features/dashboard/farmer-dashboard/pages/Notifications"),
);
const ReportAnalystic = lazy(
  () => import("@/features/dashboard/farmer-dashboard/pages/ReportAnalystic"),
);
const UserManagementPanel = lazy(
  () =>
    import("@/features/dashboard/farmer-dashboard/pages/UserManagementPanel"),
);
const OffersPromotion = lazy(
  () => import("@/features/dashboard/farmer-dashboard/pages/OffersPromotion"),
);
const FinancialDashboard = lazy(
  () =>
    import("@/features/dashboard/farmer-dashboard/pages/FinancialDashboard"),
);

const UserRoutes = [
  <Route element={<PublicRoute />} key="public">
    <Route element={<PublicLayout />}>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/sign-up" element={<SupplierRegistration />} />
    </Route>
  </Route>,
  <Route element={<ProtectedRoute />} key="user-protected">
    <Route path="/" element={<ProtectedLayout />}>
      <Route path="/home" element={<UserHome />} />

      {/* Profile */}
      <Route path="/farmer-profile" element={<FarmerProfilePage />} />
      <Route
        path="/farmer-profile-completion"
        element={<FarmerProfileCompletion />}
      />

      <Route path="/about-us" element={<AboutUs />} />
      <Route path="/company-details" element={<CompanyDetails />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/sitemap" element={<Sitemap />} />

      {/* Resources */}
      <Route path="/resources/weather" element={<WeatherPage />} />
      <Route path="/resources/crop-information" element={<CropInformation />} />

      {/* Help */}
      <Route path="/help-center" element={<AgricultureHelpCenter />} />
      <Route path="/talk-with-expert" element={<TalkWithExpert />} />

      {/* Orchards */}
      <Route path="/orchards" element={<OrchardsPage />} />
      <Route path="/orchards/:id" element={<SingleOrchardDetails />} />

      {/* Places & Bookings */}
      <Route path="/account/places" element={<PlacesPage />} />
      <Route path="/account/places/new" element={<PlacesFormPage />} />
      <Route path="/account/places/:id" element={<PlacesFormPage />} />
      <Route path="/place/:id" element={<PlacePage />} />
      <Route path="/account/bookings" element={<BookingsPage />} />
      <Route path="/account/bookings/:id" element={<SingleBookedPlace />} />

      {/* Shopping */}
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/cart" element={<CartPage />} />

      {/* Orders */}
      <Route path="/orders" element={<OrderHistoryPage />} />
      <Route path="/user-orders/:id" element={<UserOrderPage />} />
      <Route path="/order-details/:id" element={<OrderDetailsPage />} />

      {/* Others */}
      <Route path="/spray" element={<SprayPage />} />
      <Route path="/harvest" element={<Harvest />} />

      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Route>,

  <Route path="/dashboard" element={<Layout />} key="user-dashboard">
    <Route path="orchard" element={<VenderOnboarding />} />
    <Route path="weather" element={<ProductManagement />} />
    <Route path="soil" element={<SalesManagement />} />
    <Route path="pest" element={<CreditManagement />} />
    <Route path="resources" element={<FeeManagement />} />
    <Route path="financial" element={<LogisticManagement />} />
    <Route path="knowledge" element={<Notifications />} />
    <Route path="alerts" element={<ReportAnalystic />} />
    <Route path="offers" element={<OffersPromotion />} />
    <Route path="vendor-financialdashboard" element={<FinancialDashboard />} />
    <Route path="user-management" element={<UserManagementPanel />} />
  </Route>,
];

export default UserRoutes;
