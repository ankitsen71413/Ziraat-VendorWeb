import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const vendorToken = localStorage.getItem("vendor_token");

  if (!vendorToken) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
