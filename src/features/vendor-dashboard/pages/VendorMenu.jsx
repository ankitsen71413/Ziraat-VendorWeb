import React from "react";
import {
  User,
  Store,
  Lock,
  Shield,
  Bell,
  CreditCard,
  HelpCircle,
  FileText,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import MenuItem from "../components/MenuItem";
import ContentWrapper from "@/components/shared/ContentWrapper";
import VendorMenuHeader from "../components/VendorMenuHeader";

export default function VendorMenu() {
  return (
    <ContentWrapper>
      <div className="min-h-screen bg-[var(--color-white)]  py-4 space-y-6">
        <VendorMenuHeader />

        {/* ================= ACCOUNT ================= */}
        <section>
          <p className="px-2 pb-2 text-xs font-semibold text-[var(--color-black)]/60 uppercase">
            Account
          </p>
          <div className="space-y-1">
            <MenuItem
              icon={User}
              label="Profile Settings"
              path="/vendor/profile"
            />
            <MenuItem icon={Store} label="Store Details" path="/vendor/store" />
            <MenuItem
              icon={Bell}
              label="Notification Settings"
              path="/vendor/notifications"
            />
          </div>
        </section>

        {/* ================= SECURITY ================= */}
        <section>
          <p className="px-2 pb-2 text-xs font-semibold text-[var(--color-black)]/60 uppercase">
            Security
          </p>
          <div className="space-y-1">
            <MenuItem
              icon={Lock}
              label="Change Password"
              path="/vendor/change-password"
            />
            <MenuItem
              icon={Shield}
              label="Security Settings"
              path="/vendor/security"
            />
          </div>
        </section>

        {/* ================= PAYMENTS & DOCUMENTS ================= */}
        <section>
          <p className="px-2 pb-2 text-xs font-semibold text-[var(--color-black)]/60 uppercase">
            Payments & Documents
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
          <p className="px-2 pb-2 text-xs font-semibold text-[var(--color-black)]/60 uppercase">
            Support
          </p>
          <div className="space-y-1">
            <MenuItem
              icon={HelpCircle}
              label="Help & Support"
              path="/vendor/support"
            />
          </div>
        </section>

        {/* ================= LOGOUT ================= */}
        <section>
          <div className="space-y-1">
            <MenuItem icon={LogOut} label="Log Out" path="/logout" danger />
          </div>
        </section>
      </div>
    </ContentWrapper>
  );
}
