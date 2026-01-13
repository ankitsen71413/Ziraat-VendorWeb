import { Route } from "react-router-dom";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import ProtectedLayout from "@/app/layouts/ProtectedLayout";
import VendorHome from "@/features/home/VendorHome";
import NotFoundPage from "@/features/errors/NotFoundPage";

const VendorRoutes = [
  <Route element={<ProtectedRoute />} key="vendor-protected">
    <Route path="/" element={<ProtectedLayout />}>
      <Route path="/home" element={<VendorHome />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Route>,
];

export default VendorRoutes;
