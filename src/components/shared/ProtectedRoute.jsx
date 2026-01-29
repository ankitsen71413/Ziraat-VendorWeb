import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const hasUser = !!localStorage.getItem("user_token");
  const hasVendor = !!localStorage.getItem("vendor_token");

  if (!hasUser && !hasVendor) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
