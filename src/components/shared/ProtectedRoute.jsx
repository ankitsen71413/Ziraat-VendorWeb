import { Navigate, Outlet } from "react-router-dom";
import Spinner from "@/components/ui/Spinner";
import { useSessionValidation } from "@/hooks/useSessionValidation";

const ProtectedRoute = () => {
  const { checking, valid, vendorToken, vendorId } = useSessionValidation();

  if (checking) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Spinner />
      </div>
    );
  }

  if (!valid || !vendorToken) {
    return <Navigate to="/login" replace />;
  }

  if (!vendorId) {
    return <Navigate to="/bussiness-screen" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
