import { useState } from "react";
import TopHeader from "../components/DashboardHeader";
import DataTable from "../components/DataTable";

import { Search, UserPlus } from "lucide-react";
import BackButton from "@/components/shared/BackButton";
import MobileVendorTabs from "../components/MobileVendorTabs";
import PageWrapper from "@/components/shared/VendorWrapper";
export default function VendorCustomerList() {
  const [search, setSearch] = useState("");

  return (
     <PageWrapper>
    <div className="min-h-screen flex bg-[var(--color-black-hover)]/30">
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <TopHeader onMenuClick={() => setSidebarOpen(true)} />

        {/* Page */}
        <main className="flex-1 overflow-y-auto">
          {/* <BackButton /> */}
          <div className="  space-y-6">
            {/* Top Section */}
            <div className="bg-[var(--color-white)] mt-10">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                {/* Title */}
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-black)]">
                    Customers’ List
                  </h1>
                  <p className="text-sm text-[var(--color-black)] mt-1">
                    List of all your customers in one place
                  </p>
                </div>

                {/* Search */}
                <div className="w-full sm:w-[320px]">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[var(--color-gray)] bg-[var(--color-white)] focus-within:border-[var(--color-primary)] transition">
                    <Search
                      size={18}
                      className="text-[var(--color-black)]"
                    />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search customer..."
                      className="w-full outline-none bg-transparent text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Table Card */}
            <div className="bg-[var(--color-white)] ">
              {/* Data Table */}
              <div className="">
                <DataTable />
              </div>
            </div>
          </div>
        </main>

        <button
          className="sm:hidden fixed bottom-6 right-6 z-50
          w-14 h-14 rounded-full
          bg-[var(--color-primary)] text-[var(--color-white)]
          flex items-center justify-center
          shadow-lg hover:scale-105 active:scale-95 transition mb-16 "
          aria-label="Add Customer"
        >
          <UserPlus size={22} />
        </button>
      </div>
       <MobileVendorTabs />
    </div>
     </PageWrapper>
  );
}
