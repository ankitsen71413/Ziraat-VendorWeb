import { Navigate, Outlet } from "react-router-dom";
import Spinner from "@/components/ui/Spinner";
import { useSessionValidation } from "@/hooks/useSessionValidation";

const PublicRoute = () => {
  const { checking, valid, vendorToken, userToken, vendorId } =
    useSessionValidation();

  if (checking) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Spinner />
      </div>
    );
  }

  if (valid && vendorToken) {
    return <Navigate to={vendorId ? "/" : "/bussiness-screen"} replace />;
  }
  if (valid && userToken) {
    return <Navigate to="/bussiness-screen" replace />;
  }

  return <Outlet />;
};

export default PublicRoute;
