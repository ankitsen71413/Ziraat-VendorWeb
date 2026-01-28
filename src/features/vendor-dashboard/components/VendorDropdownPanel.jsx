import useIsMobile from "@/hooks/useInMobile";
import { removeItemFromLocalStorage } from "@/utils/localStorage";
import { HandshakeOutlined } from "@mui/icons-material";
import {
  Info,
  User,
  HelpCircle,
  UserCheck,
  LogOut,
  Package,
  LayoutDashboard,
  UserPlusIcon,
  PackagePlus,
  FlaskRoundIcon,
  Home,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const VendorDropdownPanel = ({ open, onClose, isSupplierLoggedIn }) => {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("token");
  const isMobile = useIsMobile(1100);

  const handleLogout = () => {
    removeItemFromLocalStorage("token");
    removeItemFromLocalStorage("loginData");
    toast.success("Logged out successfully!");
    navigate("/login");
    onClose();
  };

  const vendorLinks = [
    {
      label: "Home",
      path: "/",
      icon: <Home size={16} />,
    },
    {
      label: "Products",
      path: "/products",
      icon: <Package size={16} />,
    },
    // {
    //   label: "Dashboard",
    //   path: "/dashboard",
    //   icon: <LayoutDashboard size={16} />,
    // },
    {
      label: "Settings",
      path: "/menu",
      icon: <UserCheck size={16} />,
    },
    {
      label: "Help Center",
      path: "/vendor/help",
      icon: <HelpCircle size={16} />,
    },
  ];

  return (
    <div
      className={`absolute z-50 right-0 mt-4 w-64 rounded-lg bg-[var(--color-white)] shadow-lg transition-all duration-200 ease-out ${
        open
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none -translate-y-1 scale-95 opacity-0"
      }`}
    >
      <div className="flex flex-col py-2">
        {/* ABOUT */}
        <Link
          to="/about-us"
          onClick={onClose}
          className="flex items-center gap-3 px-4 py-2 text-sm text-[var(--color-black)] hover:bg-[var(--color-black-hover)] transition"
        >
          <Info size={16} />
          <span>About Us</span>
        </Link>

        <Link
          to="/help-center"
          onClick={onClose}
          className="flex items-center gap-3 px-4 py-2 text-sm text-[var(--color-black)] hover:bg-[var(--color-black-hover)] transition"
        >
          <HelpCircle size={16} />
          <span>Help Center</span>
        </Link>

        <hr className="my-1 border-[var(--color-black-hover)]" />

        {/* VENDOR SECTION */}
        <p className="px-4 py-1 text-xs uppercase tracking-wide opacity-60">
          Vendor
        </p>

        {vendorLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            onClick={onClose}
            className="flex items-center gap-3 px-4 py-2 text-sm text-[var(--color-black)] hover:bg-[var(--color-black-hover)] transition"
          >
            {link.icon}
            <span>{link.label}</span>
          </Link>
        ))}

        <hr className="my-1 border-[var(--color-black-hover)]" />

        {/* ORDERS */}
        <Link
          to="/orders"
          onClick={onClose}
          className="flex items-center gap-3 px-4 py-2 text-sm text-[var(--color-black)] hover:bg-[var(--color-black-hover)] transition"
        >
          <Package size={16} />
          <span>My Orders</span>
        </Link>

        {/* MOBILE / SUPPLIER */}
        {isMobile && (
          <>
            {isSupplierLoggedIn ? (
              <>
                <Link
                  to="/dashboard/orchard"
                  onClick={onClose}
                  className="flex items-center gap-3 px-4 py-2 text-sm text-[var(--color-black)] hover:bg-[var(--color-black-hover)] transition"
                >
                  <LayoutDashboard size={16} />
                  <span>Supplier Dashboard</span>
                </Link>

                <Link
                  to="/supplier-profile"
                  onClick={onClose}
                  className="flex items-center gap-3 px-4 py-2 text-sm text-[var(--color-black)] hover:bg-[var(--color-black-hover)] transition"
                >
                  <User size={16} />
                  <span>Supplier Profile</span>
                </Link>
              </>
            ) : (
              <Link
                to="/supplier-register"
                onClick={onClose}
                className="flex items-center gap-3 px-4 py-2 text-sm text-[var(--color-black)] hover:bg-[var(--color-black-hover)] transition"
              >
                <HandshakeOutlined fontSize="small" />
                <span>Become a Supplier</span>
              </Link>
            )}

            <Link
              to="/fertilizers"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-2 text-sm text-[var(--color-black)] hover:bg-[var(--color-black-hover)] transition"
            >
              <FlaskRoundIcon size={16} />
              <span>Fertilizers</span>
            </Link>
          </>
        )}

        <hr className="my-1 border-[var(--color-black-hover)]" />

        {/* ACCOUNT */}
        {isLoggedIn ? (
          <>
            <Link
              to="/farmer-profile"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-2 text-sm text-[var(--color-black)] hover:bg-[var(--color-black-hover)] transition"
            >
              <User size={16} />
              <span>Profile</span>
            </Link>

            <Link
              to="/add-products"
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-2 text-sm text-[var(--color-black)] hover:bg-[var(--color-black-hover)] transition"
            >
              <PackagePlus size={16} />
              <span>Add Product</span>
            </Link>

            <div
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-2 text-sm cursor-pointer text-[var(--color-black)] hover:bg-[var(--color-black-hover)] transition"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </div>
          </>
        ) : (
          <Link
            to="/login"
            onClick={onClose}
            className="flex items-center gap-3 px-4 py-2 text-sm text-[var(--color-black)] hover:bg-[var(--color-black-hover)] transition"
          >
            <User size={16} />
            <span>Log in / Sign up</span>
          </Link>
        )}
      </div>
    </div>
  );
};

export default VendorDropdownPanel;
