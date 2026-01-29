import { Navigate, Outlet } from "react-router-dom";

const PublicRoute = () => {
  const vendorToken = localStorage.getItem("vendor_token");
  const userToken = localStorage.getItem("user_token");

  if (vendorToken) {
    return <Navigate to="/" replace />;
  }

  if (userToken) {
    return <Navigate to="/bussiness-screen" replace />;
  }

  return <Outlet />;
};

export default PublicRoute;
