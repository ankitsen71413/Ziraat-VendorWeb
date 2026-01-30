import { Navigate, Outlet } from "react-router-dom";

const BusinessRoute = () => {
  const userToken = localStorage.getItem("user_token");
  const vendorToken = localStorage.getItem("vendor_token");

  if (vendorToken) return <Navigate to="/" replace />;

  if (userToken) return <Outlet />;

  return <Navigate to="/login" replace />;
};

export default BusinessRoute;
