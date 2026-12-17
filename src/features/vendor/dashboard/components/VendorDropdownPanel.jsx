import { useLogoutMutation } from "@/features/auth/hooks/useAuthQuery";
import useIsMobile from "@/hooks/useInMobile";
import { useAuth } from "@/providers/AuthContext";
import { removeItemFromLocalStorage } from "@/utils/localStorage";
import ChangeCircle from "@mui/icons-material/ChangeCircle";
import Dashboard from "@mui/icons-material/Dashboard";
import DashboardCustomize from "@mui/icons-material/DashboardCustomize";
import DashboardSharp from "@mui/icons-material/DashboardSharp";
import HandshakeOutlined from "@mui/icons-material/HandshakeOutlined";
import {
  Info,
  User,
  AlertTriangle,
  HelpCircle,
  UserCheck,
  LogOut,
  Package,
  LayoutDashboard,
  UserPlusIcon,
  PackagePlus,
  FlaskRoundIcon,
  Home,
  LineChart,
  BarChart2,
  BarChart4,
  LineChartIcon,
  LucideLayoutDashboard,
  Shield,
  Settings,
  ListOrdered,
  RefreshCcw,
  Repeat,
  BadgePercent,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const VendorDropdownPanel = ({ open, onClose, isSupplierLoggedIn }) => {
  const { logoutAll } = useAuth();
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("vendor_token");
  // const { mutate: logout } = useLogoutMutation();

  // const handleLogout = () => {
  //   logout(undefined, {
  //     onSuccess: () => {
  //       logoutAll(); // clear local storage / tokens
  //       toast.success("Logged out successfully!");
  //       navigate("/login");
  //       onClose();
  //     },
  //     onError: () => {
  //       toast.error("Logout failed. Please try again.");
  //     },
  //   });
  // };
  const { mutateAsync: logout } = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logout();

      logoutAll();
      toast.success("Logged out successfully!");
      navigate("/login");
      onClose();
    } catch (error) {
      toast.error("Logout failed. Please try again.");
    }
  };

  const vendorLinks = [
    // {
    //   label: "Dashboard",
    //   path: "/dashboard",
    //   icon: <LayoutDashboard size={16} />,
    // },

    {
      label: "Settings",
      path: "/menu",
      icon: <Settings size={16} />,
    },
  ];

  return (
    <div
      className={`absolute z-50 right-0 mt-3 w-64 rounded-2xl bg-white border border-slate-200 shadow-[0_8px_28px_rgba(0,0,0,0.12)] transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] overflow-hidden ${
        open
          ? "translate-y-0 opacity-100 scale-100"
          : "pointer-events-none -translate-y-2 opacity-0 scale-95"
      }`}
    >
      <div className="flex flex-col py-2">
        {/* HELP CENTER - High priority positioning */}
        {/* <Link
          to="/help-center"
          onClick={onClose}
          className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors"
        >
          <HelpCircle size={18} className="text-slate-500" />
          <span>Help Center</span>
        </Link> */}

        {/*  + */}

        {/* VENDOR SECTION */}
        <div className="px-4 pt-3 pb-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-400">
            Vendor
          </p>
        </div>

        {/* {vendorLinks.map((link) => (
          <Link
            key={link.path}
            // to={link.path}
            onClick={onClose}
            className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <span className="text-slate-400">{link.icon}</span>
            <span className="font-normal">{link.label}</span>
          </Link>
        ))} */}

        <div className="h-[1px] bg-slate-100 my-1" />

        {/* ORDERS */}
        {/* <Link
          to="/orders"
          onClick={onClose}
          className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <Package size={18} className="text-slate-500" />
          <span>My Orders</span>
        </Link>

        <div className="h-[1px] bg-slate-100 my-1" /> */}

        {/* ACCOUNT LOGIC */}
        {isLoggedIn ? (
          <>
            <Link
              to="/supplier-profile"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <User size={18} className="text-slate-500" />
              <span>Profile</span>
            </Link>{" "}
            <Link
              to="/my-orders"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <Package size={18} className="text-slate-500" />
              <span>My Orders</span>
            </Link>
            <Link
              to="/expired-products"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <AlertTriangle size={18} className="text-slate-500" />
              <span>Expired Products</span>
            </Link>
            <Link
              to="/vendor-offers"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <BadgePercent size={18} className="text-slate-500" />
              <span>Offers</span>
            </Link>
            <Link
              to="/change-password"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <Repeat size={18} className="text-slate-500" />{" "}
              <span>Change Password</span>
            </Link>
            <div
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 text-sm cursor-pointer text-rose-600 font-semibold hover:bg-rose-50 transition-colors"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </div>
          </>
        ) : (
          <Link
            to="/login"
            onClick={onClose}
            className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition-colors"
          >
            <User size={18} className="text-slate-500" />
            <span>Log in / Sign up</span>
          </Link>
        )}
      </div>
    </div>
  );
};

export default VendorDropdownPanel;
