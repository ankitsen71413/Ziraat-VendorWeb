import { Outlet } from "react-router-dom";
import AuthPageWrapper from "@/components/shared/AuthPageWrapper";
import { useRoleContext } from "@/providers/RoleContext";
import VendorAuthPageWrapper from "@/components/shared/VendorPageWrapper";

const PublicLayout = () => {
  const { user } = useRoleContext();

  const Wrapper =
    user?.role === "vendor" ? VendorAuthPageWrapper : AuthPageWrapper;

  return (
    <AuthPageWrapper>
      <Outlet />
    </AuthPageWrapper>
  );
};

export default PublicLayout;
