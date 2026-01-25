import React from "react";
import {
  User,
  Store,
  Package,
  CreditCard,
  FileText,
  ShieldCheck,
  Bell,
  HelpCircle,
  LogOut,
} from "lucide-react";

import MenuItem from "../components/MenuItem";
import ContentWrapper from "@/components/shared/ContentWrapper";
import VendorMenuHeader from "../components/VendorMenuHeader";

export default function VendorSettings() {
  return (
    <ContentWrapper>
      <div className="min-h-screen bg-[var(--color-white)] py-4 space-y-6">
        <VendorMenuHeader title="Settings" />

        {/* ================= ACCOUNT ================= */}
        <section>
          <p className="px-2 pb-2 text-xs font-semibold text-black/60 uppercase">
            Account
          </p>
          <div className="space-y-1">
            <MenuItem
              icon={User}
              label="Profile Information"
              path="/vendor/profile"
            />
            <MenuItem
              icon={ShieldCheck}
              label="Security & Password"
              path="/vendor/security"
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
