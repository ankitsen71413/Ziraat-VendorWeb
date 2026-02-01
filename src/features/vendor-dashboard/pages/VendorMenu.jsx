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
} from "lucide-react";

import MenuItem from "../components/MenuItem";
import ContentWrapper from "@/components/shared/ContentWrapper";
import { useAuth } from "@/providers/AuthContext";
import SectionHeader from "../components/SectionHeader";
import { Dashboard } from "@mui/icons-material";

export default function VendorMenu() {
  const { logoutAll } = useAuth();
  return (
    <ContentWrapper>
      <div className="min-h-screen bg-[var(--color-white)] py-4 space-y-6 mb-20">
        <SectionHeader
          title="Vendor Menu"
          description="Quick access to support and settings"
          icon={<Dashboard fontSize="small" />}
          onIconClick={() => navigate("/dashboard/weather")}
        />

        {/* ================= ACCOUNT ================= */}
        <section>
          <p className="px-2 pb-2 text-xs font-semibold text-black/60 uppercase">
            Account
          </p>
          <div className="space-y-1">
            <MenuItem
              icon={ShieldCheck}
              label="Change Password"
              path="/vendor/change-password"
            />
          </div>
        </section>

        {/* ================= STORE ================= */}
        <section>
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
        </section>

        {/* ================= PAYMENTS ================= */}
        <section>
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
        </section>

        {/* ================= SUPPORT ================= */}
        <section>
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
        </section>

        {/* ================= ABOUT & MORE ================= */}
        <section>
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
              icon={FileText}
              label="Vendor Dashboard"
              path="/dashboard"
            />
            <MenuItem
              icon={ShieldCheck}
              label="Privacy Policy"
              path="/privacy"
            />
          </div>
        </section>

        {/* ================= DANGER ZONE ================= */}
        <section>
          <p className="px-2 pb-2 text-xs font-semibold text-red-600 uppercase">
            Danger Zone
          </p>
          <div className="space-y-0">
            <MenuItem
              icon={Trash2}
              label="Delete Account"
              path="/vendor/delete-account"
              danger
            />
          </div>
        </section>

        {/* ================= LOGOUT ================= */}
        <section>
          <div className="space-y-0" onClick={() => logoutAll()}>
            <MenuItem icon={LogOut} label="Log Out" path="/login" danger />
          </div>
        </section>
      </div>
    </ContentWrapper>
  );
}
