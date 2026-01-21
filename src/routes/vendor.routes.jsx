import { Route } from "react-router-dom";
import ProtectedRoute from "@/components/shared/ProtectedRoute";
import ProtectedLayout from "@/app/layouts/ProtectedLayout";
import VendorHome from "@/features/home/VendorHome";
import NotFoundPage from "@/features/errors/NotFoundPage";
import LoginPage from "@/features/auth/pages/LoginPage";
import SupplierRegistration from "@/features/supplier-registration/SupplierRegistration";
import PublicRoute from "@/components/shared/PublicRoute";
import PublicLayout from "@/app/layouts/PublicLayout";

import Products from "@/features/add-products/pages/Products";
import VendorSettings from "@/features/vendor-dashboard/pages/VendorSettings";
import AllProductList from "@/features/vendor-dashboard/pages/AllProductList";
import AddedProducts from "@/features/vendor-dashboard/pages/AddedProducts";
import VendorCustomerList from "@/features/vendor-dashboard/pages/VendorCustomerList";
import VendorHomeScreen from "@/features/vendor-dashboard/pages/VendorHomeScreen";
import VendorLayout from "@/app/layouts/VendorLayout";

const VendorRoutes = [
  <Route element={<VendorLayout />}>
    <Route element={<PublicRoute />} key="vendor-protected">
      <Route path="/" element={<PublicLayout />}>
        {/* <Route path="/" element={<VendorHome />} /> */}
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/sign-up" element={<SupplierRegistration />} />
        <Route path="/vendor-products" element={<Products />} />
        <Route path="/vendorSettings" element={<VendorSettings />} />
        <Route path="/" element={<VendorHomeScreen />} />
        <Route path="/vendorCustomerList" element={<VendorCustomerList />} />
        <Route path="/AllProductList" element={<AllProductList />} />
        <Route path="/AddedProducts" element={<AddedProducts />} />
      </Route>
    </Route>
    ,
  </Route>,
];

export default VendorRoutes;
