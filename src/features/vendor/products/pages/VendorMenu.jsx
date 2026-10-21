import React from "react";
import {
  Store,
  Package,
  CreditCard,
  FileText,
  ShieldCheck,
  Bell,
  HelpCircle,
  LogOut,
  Info,
  Trash2,
  User,
  PieChart,
  LineChart,
  BadgePercent,
  AlertTriangle,
} from "lucide-react";

import MenuItem from "../../dashboard/components/MenuItem";
import ContentWrapper from "@/components/shared/ContentWrapper";
import { useAuth } from "@/providers/AuthContext";
import SectionHeader from "../../dashboard/components/SectionHeader";
import { Dashboard } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useLogoutMutation } from "@/features/auth/hooks/useAuthQuery";
import { toast } from "react-toastify";

export default function VendorMenu() {
  const { logoutAll } = useAuth();
  const navigate = useNavigate();

  const { mutate: logout } = useLogoutMutation();

  // const handleLogout = () => {
  //   logoutAll();
  //   toast.success("Logged out successfully!");
  //   navigate("/login");
  //   onClose();
  // };

  const handleLogout = () => {
    logoutAll();
    navigate("/login");
    // logout(undefined, {
    //   onSuccess: () => {
    //     logoutAll(); // clear local storage / tokens
    //     toast.success("Logged out successfully!");
    //     navigate("/login");
    //     // onClose();
    //   },
    //   onError: () => {
    //     toast.error("Logout failed. Please try again.");
    //   },
    // });
  };
  return (
    <ContentWrapper>
      <div className="min-h-screen bg-[var(--color-white)] py-0 space-y-6 ] flex-row">
        <SectionHeader
          title="Vendor Menu"
          description="Quick access to support and settings"
          // icon={<Dashboard fontSize="medium" />}
        />
        {/* <section>
          <p className="px-2 pb-2 text-xs font-semibold text-black/60 uppercase">
            Account
          </p>
          <div className="space-y-1">
            <MenuItem
              icon={ShieldCheck}
              label="Change Password"
              path="/change-password"
            />
          </div>
        </section> */}

        {/* ================= STORE ================= */}
        {/* <section>
          <p className="px-2 pb-2 text-xs font-semibold text-black/60 uppercase">
            Store
          </p>
          <div className="space-y-1">
            <MenuItem icon={Store} label="Store Details" path="/vendor/store" />
            <MenuItem
              icon={Package}
              label="Product Management"
              path="/vendor/products"
            />
            <MenuItem
              icon={Bell}
              label="Store Notifications"
              path="/vendor/notifications"
            />
          </div>
        </section> */}

        {/* ================= PRODUCTS ================= */}
        <section>
          <p className="px-2 pb-2 text-xs font-semibold text-black/60 uppercase">
            Products
          </p>
          <div className="space-y-1">
            <MenuItem
              icon={AlertTriangle}
              label="Expired Products"
              path="/expired-products"
            />
          </div>
        </section>

        {/* ================= Total Orders ================= */}
        <section>
          <p className="px-2 pb-2 text-xs font-semibold text-black/60 uppercase">
            Total Orders
          </p>
          <div className="space-y-1">
            {/* <MenuItem icon={Store} label="Store Details" path="/vendor/store" /> */}
            <MenuItem icon={Package} label="All Orders" path="/my-orders" />
            {/* <MenuItem
              icon={Bell}
              label="Store Notifications"
              path="/vendor/notifications"
            /> */}
          </div>
        </section>
        {/* ================= PAYMENTS ================= */}
        {/* <section>
          <p className="px-2 pb-2 text-xs font-semibold text-black/60 uppercase">
            Payments
          </p>
          <div className="space-y-1">
            <MenuItem
              icon={CreditCard}
              label="Bank & Payouts"
              path="/vendor/payouts"
            />
            <MenuItem
              icon={FileText}
              label="Invoices & Reports"
              path="/vendor/reports"
            />
          </div>
        </section> */}

        {/* ================= SUPPORT ================= */}
        {/* <section>
          <p className="px-2 pb-2 text-xs font-semibold text-black/60 uppercase">
            Support
          </p>
          <div className="space-y-1">
            <MenuItem
              icon={HelpCircle}
              label="Help & Support"
              path="/vendor/help"
            />
          </div>
        </section> */}

        {/* ================= ABOUT & MORE ================= */}
        {/* <section>
          <p className="px-2 pb-2 text-xs font-semibold text-black/60 uppercase">
            About & More
          </p>
          <div className="space-y-1">
            <MenuItem icon={Info} label="About Us" path="/about-us" />
            <MenuItem
              icon={FileText}
              label="Terms & Conditions"
              path="/terms"
            />
            
            <MenuItem
              icon={ShieldCheck}
              label="Privacy Policy"
              path="/privacy"
            />
            <MenuItem icon={LineChart} label="Analytics" path="/dashboard" />
          </div>
        </section> */}

        {/* ================= DANGER ZONE ================= */}
        <section>
          <p className="px-2 pb-2 text-xs font-semibold text-black/60 uppercase">
            Account
          </p>
          <div className="space-y-1">
            {/* My Account / Profile link */}
            <MenuItem
              icon={User} // or any profile icon you have
              label="My Account"
              path="/supplier-profile" // link to profile page
            />
            <MenuItem
              icon={BadgePercent} // or any profile icon you have
              label="Offers"
              path="/vendor-offers" // link to offers page
            />

            {/* Change Password */}
            <MenuItem
              icon={ShieldCheck}
              label="Change Password"
              path="/change-password"
            />
          </div>

          {/* Log Out */}
          <div className="mb-0" onClick={handleLogout}>
            <MenuItem icon={LogOut} label="Log Out" danger />
          </div>
        </section>
      </div>
    </ContentWrapper>
  );
}
