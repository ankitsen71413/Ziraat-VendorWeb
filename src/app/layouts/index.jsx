import { DEFAULT_ROLE } from "@/constants/role";
import DashboardLayout from "./DashboardLayout";
import ProtectedLayout from "./ProtectedLayout";
import PublicLayout from "./PublicLayout";

const Layout = ({ children }) => {
  if (DEFAULT_ROLE === "vendor") {
    return <DashboardLayout>{children}</DashboardLayout>;
  }

  if (DEFAULT_ROLE === "user") {
    return <ProtectedLayout>{children}</ProtectedLayout>;
  }

  return <PublicLayout>{children}</PublicLayout>;
};

export default Layout;
