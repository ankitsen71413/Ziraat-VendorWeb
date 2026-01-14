import { Route } from "react-router-dom";
import { lazy } from "react";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import ProtectedLayout from "@/app/layouts/ProtectedLayout";
import Layout from "@/app/layouts";
import UserHome from "@/features/home/UserHome";

/* ===== Lazy Pages ===== */
const CompanyDetails = lazy(
  () => import("@/features/privacy-policies/pages/CompanyDetails")
);
const CropInformation = lazy(
  () => import("@/features/crop-information/pages/CropInformation")
);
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
const SingleBookedPlace = lazy(
  () => import("@/features/bookings/pages/SingleBookedPlace")
);
const NotFoundPage = lazy(() => import("@/features/errors/NotFoundPage"));
const FarmerProfilePage = lazy(
  () => import("@/features/farmers/pages/FarmerProfilePage")
);
const FarmerProfileCompletion = lazy(
  () => import("@/features/farmers/pages/FarmerProfileCompletion")
);
const OrchardsPage = lazy(
  () => import("@/features/orchards/pages/OrchardsPage")
);
const SingleOrchardDetails = lazy(
  () => import("@/features/orchards/pages/SingleOrchardDetails")
);
const SprayPage = lazy(() => import("@/features/spray/pages/SprayPage"));
const Harvest = lazy(() => import("@/features/Harvest/Pages/Harvest"));

/* ===== Orders ===== */
const OrderHistoryPage = lazy(
  () => import("@/features/orders/orderHistory/pages/orderHistoryPage")
);
const UserOrderPage = lazy(
  () => import("@/features/orders/userOrders/pages/UserOrdersPage")
);
const OrderDetailsPage = lazy(
  () => import("@/features/orders/orderDetails/pages/OrderDetailsPage")
);

/* ===== Dashboard ===== */
const OrchardPanel = lazy(
  () => import("@/features/dashboard/farmer-dashboard/pages/OrchardPanel")
);
const WeatherPanel = lazy(
  () => import("@/features/dashboard/farmer-dashboard/pages/WeatherPanel")
);
const SoilWaterNutrientPanel = lazy(
  () =>
    import("@/features/dashboard/farmer-dashboard/pages/SoilWaterNutrientPanel")
);
const PestPanel = lazy(
  () => import("@/features/dashboard/farmer-dashboard/pages/PestPanel")
);
const ResourcesPanel = lazy(
  () => import("@/features/dashboard/farmer-dashboard/pages/ResourcesPanel")
);
const FinancialPanel = lazy(
  () => import("@/features/dashboard/farmer-dashboard/pages/FinancialPanel")
);
const KnowledgePanel = lazy(
  () => import("@/features/dashboard/farmer-dashboard/pages/KnowledgePanel")
);
const AlertPanel = lazy(
  () => import("@/features/dashboard/farmer-dashboard/pages/AlertPanel")
);

/* ===== USER ROUTES ===== */
const UserRoutes = [
  <Route element={<ProtectedRoute />} key="user-protected">
    <Route path="/" element={<ProtectedLayout />}>
      <Route path="/home" element={<UserHome />} />

      {/* Profile */}
      <Route path="/farmer-profile" element={<FarmerProfilePage />} />
      <Route
        path="/farmer-profile-completion"
        element={<FarmerProfileCompletion />}
      />

      {/* Static Pages */}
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

  /* ===== USER DASHBOARD ===== */
  <Route path="/dashboard" element={<Layout />} key="user-dashboard">
    <Route path="orchard" element={<OrchardPanel />} />
    <Route path="weather" element={<WeatherPanel />} />
    <Route path="soil" element={<SoilWaterNutrientPanel />} />
    <Route path="pest" element={<PestPanel />} />
    <Route path="resources" element={<ResourcesPanel />} />
    <Route path="financial" element={<FinancialPanel />} />
    <Route path="knowledge" element={<KnowledgePanel />} />
    <Route path="alerts" element={<AlertPanel />} />
  </Route>,
];

export default UserRoutes;
