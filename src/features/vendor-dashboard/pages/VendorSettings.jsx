import { useState, useEffect } from "react";
import TopHeader from "../components/DashboardHeader";

import SecurityTab from "../components/SecurityTab";
import NotificationsTab from "../components/NotificationsTab";
import SupportTab from "../components/SupportTab";
import MobileVendorTabs from "../components/MobileVendorTabs";
import { LogOut } from "lucide-react";
import PageWrapper from "@/components/shared/VendorWrapper";

export default function VendorSettings() {
  const [unsaved, setUnsaved] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      if (!unsaved) return;
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [unsaved]);

  //  Logout handler (replace with your logic)
  const handleLogout = () => {
    // Example:
    // localStorage.clear();
    // navigate("/login");
    alert("Logged out successfully!");
  };

  return (
  <PageWrapper>
      <div className="min-h-screen bg-[var(--color-black-hover)]">
      <div className="flex flex-col min-h-screen">
        <TopHeader />

        {/*  Main Content */}
        <main className="flex-1 w-full">
          <div className=" space-y-8">
            {/* ================= HEADER ================= */}
            <section className="mt-10">
              <div className="space-y-2">
                <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-black)] tracking-tight">
                  Settings
                </h1>

                <p className="text-sm sm:text-base text-[var(--color-black)]/70 max-w-2xl leading-relaxed">
                  Manage your account security, password, and notification preferences in one place.
                </p>
              </div>
            </section>

            {/* ================= SECURITY ================= */}
            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-6 w-1 rounded-full bg-[var(--color-primary)]" />
                <h2 className="text-lg sm:text-xl font-bold text-[var(--color-black)]">
                  Security
                </h2>
              </div>

              <div className="rounded-3xl border border-[var(--color-gray)] bg-[var(--color-white)] shadow-sm p-5 sm:p-6">
                <SecurityTab setUnsaved={setUnsaved} />
              </div>
            </section>

            {/* ================= NOTIFICATIONS ================= */}
            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-6 w-1 rounded-full bg-[var(--color-primary)]" />
                <h2 className="text-lg sm:text-xl font-bold text-[var(--color-black)]">
                  Notifications
                </h2>
              </div>

              <div className="rounded-3xl border border-[var(--color-gray)] bg-[var(--color-white)] shadow-sm p-5 sm:p-6">
                <NotificationsTab setUnsaved={setUnsaved} />
              </div>
            </section>

            {/* ================= SUPPORT ================= */}
            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-6 w-1 rounded-full bg-[var(--color-primary)]" />
                <h2 className="text-lg sm:text-xl font-bold text-[var(--color-black)]">
                  Support
                </h2>
              </div>

              <div className="rounded-3xl border border-[var(--color-gray)] bg-[var(--color-white)] shadow-sm p-5 sm:p-6">
                <SupportTab />
              </div>
            </section>

            {/* ================= LOGOUT (LAST) ================= */}
            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-6 w-1 rounded-full bg-[var(--color-error)]" />
                <h2 className="text-lg sm:text-xl font-bold text-[var(--color-black)]">
                  Account
                </h2>
              </div>

              <div className="rounded-3xl border border-[var(--color-error)] bg-[var(--color-white)] shadow-sm p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[var(--color-black)]">
                      Logout
                    </h3>
                    <p className="text-sm text-[var(--color-black)]/60 mt-1">
                      You will be signed out from your vendor account.
                    </p>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="
                      w-full sm:w-auto
                      inline-flex items-center justify-center gap-2
                      px-5 py-3 rounded-2xl
                      bg-[var(--color-error)] text-[var(--color-white)] font-semibold
                    
                      active:scale-[0.98]
                    "
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </div>
              </div>
            </section>
          </div>
        </main>

        {/* ================= STICKY SAVE BAR ================= */}
        {unsaved && (
          <div className="fixed bottom-16 md:bottom-0 left-0 right-0 z-50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="rounded-3xl border border-[var(--color-gray)] bg-[var(--color-white)] shadow-xl p-4 flex items-center justify-between gap-3">
                <p className="text-sm text-[var(--color-black)]">
                  You have unsaved changes.
                </p>

                <button
                  onClick={() => setUnsaved(false)}
                  className="px-5 py-3 rounded-2xl bg-[var(--color-primary)] text-[var(--color-white)] font-semibold
                  hover:bg-[var(--color-primary-hover)] transition active:scale-[0.98]"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= MOBILE BOTTOM TABS ================= */}
        <MobileVendorTabs />
      </div>
    </div>
  </PageWrapper>
  );
}
