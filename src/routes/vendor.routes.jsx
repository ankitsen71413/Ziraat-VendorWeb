import { Route } from "react-router-dom";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import ProtectedLayout from "@/app/layouts/ProtectedLayout";
import VendorHome from "@/features/home/VendorHome";
import NotFoundPage from "@/features/errors/NotFoundPage";
import LoginPage from "@/features/auth/pages/LoginPage";
import SupplierRegistration from "@/features/supplier-registration/SupplierRegistration";
import PublicRoute from "@/components/shared/PublicRoute";
import PublicLayout from "@/app/layouts/PublicLayout";
import VendorHomeScreen from "@/features/vendor-dashboard/pages/VendorHomeScreen";
import Products from "@/features/add-products/pages/Products";
import VendorSettings from "@/features/vendor-dashboard/pages/VendorSettings";
import VendorHelpCenter from "@/features/vendor-dashboard/pages/VendorHelpCenter";

const VendorRoutes = [
  <Route element={<PublicRoute />} key="vendor-protected">
    <Route path="/" element={<PublicLayout />}>
      <Route path="/" element={<VendorHomeScreen />} />
      <Route path="*" element={<NotFoundPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/sign-up" element={<SupplierRegistration />} />
      <Route path="/vendor-products" element={<Products />} />
      <Route path="/vendorSettings" element={<VendorSettings />} />
      <Route path="/vendorHomeScreen" element={<VendorHomeScreen />} />
      <Route path="/vendorHelpCenter" element={<VendorHelpCenter />} />


    </Route>
  </Route>,
];

export default VendorRoutes;
