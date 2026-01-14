import { Route } from "react-router-dom";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import ProtectedLayout from "@/app/layouts/ProtectedLayout";
import VendorHome from "@/features/home/VendorHome";
import NotFoundPage from "@/features/errors/NotFoundPage";
import LoginPage from "@/features/auth/pages/LoginPage";
import SupplierRegistration from "@/features/supplier-registration/SupplierRegistration";
import PublicRoute from "@/components/shared/PublicRoute";
import PublicLayout from "@/app/layouts/PublicLayout";

const VendorRoutes = [
  <Route element={<PublicRoute />} key="vendor-protected">
    <Route path="/" element={<PublicLayout />}>
      <Route path="/home" element={<VendorHome />} />
      <Route path="*" element={<NotFoundPage />} />
       <Route path="/login" element={<LoginPage />} />
      <Route path="/sign-up" element={<SupplierRegistration />} />
    </Route>
  </Route>,
];

export default VendorRoutes;
