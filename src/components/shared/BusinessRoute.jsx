import { Navigate, Outlet } from "react-router-dom";
import Spinner from "@/components/ui/Spinner";
import { useSessionValidation } from "@/hooks/useSessionValidation";

const BusinessRoute = () => {
  const { checking, valid, vendorToken, userToken, vendorId } =
    useSessionValidation();

  if (checking) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Spinner />
      </div>
    );
  }

  if (!valid) return <Navigate to="/login" replace />;

  if (vendorToken && vendorId) return <Navigate to="/" replace />;

  if (vendorToken || userToken) return <Outlet />;

  return <Navigate to="/login" replace />;
};

export default BusinessRoute;
