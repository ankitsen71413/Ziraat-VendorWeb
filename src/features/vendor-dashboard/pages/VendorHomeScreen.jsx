import { useState } from "react";
import TopHeader from "../components/DashboardHeader";
import DataTable from "../components/DataTable";
import Sidebar from "../components/Sidebar";
import { UserPlus } from "lucide-react";

export default function VendorHomeScreen() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[var(--color-white)] ">
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      <div className="flex-1 flex flex-col">
        <TopHeader onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 ml-0 lg:ml-56 lg:mt-10 overflow-y-auto">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Title */}
            <div className="mt-6">
              <h1 className="text-xl sm:text-2xl font-semibold text-[var(--color-black)]">
                Customers’ List
              </h1>
              <p className="text-xs sm:text-sm text-[var(--color-black)]">
                Dashboard / Customers List
              </p>
            </div>

            {/* Desktop Actions */}
            <div className="hidden sm:flex gap-3">
              <button
                className="px-4 py-2 rounded-xl border border-[var(--color-primary)]
                text-[var(--color-white)] bg-[var(--color-primary)] transition"
              >
                + New Customer
              </button>

              <input
                placeholder="Search..."
                className="px-4 py-2 rounded-xl border border-[var(--color-primary)]
                outline-none w-64"
              />
            </div>

            {/* Mobile Search */}
            <div className="sm:hidden">
              <input
                placeholder="Search..."
                className="px-4 py-2 rounded-xl border border-[var(--color-primary)]
                outline-none w-full"
              />
            </div>
          </div>

          <DataTable />
        </main>
      </div>

      <button
        className="sm:hidden fixed bottom-20 right-6 z-50
  w-14 h-14 rounded-full
  bg-[var(--color-primary)] text-[var(--color-white)]
  flex items-center justify-center
  shadow-lg hover:scale-105 active:scale-95 transition"
        aria-label="Add Customer"
      >
        <UserPlus size={22} />
      </button>
    </div>
  );
}
