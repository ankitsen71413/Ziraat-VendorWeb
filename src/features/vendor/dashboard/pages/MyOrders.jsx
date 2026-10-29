import React, { useMemo, useState } from "react";
import ContentWrapper from "@/components/shared/ContentWrapper";
import OrdersTable from "../components/OrdersTable";
import { PackageSearch, ChevronLeft, ChevronRight } from "lucide-react";
import { useGetAllVendorOrders } from "../hooks/useAllVerdorOrders.hooks";

const PAGE_SIZE = 10;
// Large page size used only to fetch every order once for the summary totals
const STATS_FETCH_SIZE = 10000;

const buildPayload = (start, number) => ({
  pagination: {
    start,
    totalItemCount: 0,
    number,
  },

  search: {
    predicateObject: {
      additionalProp1: [""],
      additionalProp2: [""],
      additionalProp3: [""],
    },
  },

  sort: {
    predicate: "",
    reverse: true,
  },
});

export default function MyOrders() {
  const vendorId = localStorage.getItem("vendor_id");

  const [currentPage, setCurrentPage] = useState(1);

  // Paginated payload (table)
  const payload = useMemo(
    () => buildPayload((currentPage - 1) * PAGE_SIZE, PAGE_SIZE),
    [currentPage],
  );

  // Payload that always fetches all orders (summary stats), independent of page
  const statsPayload = useMemo(() => buildPayload(0, STATS_FETCH_SIZE), []);

  const { data, isLoading, isError } = useGetAllVendorOrders(payload);
  const { data: statsData } = useGetAllVendorOrders(statsPayload);

  const orders =
    data?.items?.map((item) => ({
      id: item.id,
      status: item.orderStatus,
      customer: item.customerName,
      created: item.createdOn,
      total: item.orderTotal,
      totalString: item.orderTotalString,
    })) || [];

  const totalPages = data?.numberOfPages || 1;

  // Summary stats across ALL pages
  const totalOrders = statsData?.totalRecord ?? data?.totalRecord ?? 0;

  const totalRevenue = (statsData?.items || []).reduce(
    (sum, item) => sum + (Number(item.orderTotal) || 0),
    0,
  );

  const totalCompleted = (statsData?.items || []).filter(
    (item) => item.orderStatus === "Complete",
  ).length;

  const formattedRevenue = totalRevenue.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const handlePrev = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  return (
    <ContentWrapper>
      <div className="min-h-screen">
        {/* Header */}
        <div className="border-[var(--color-gray)] bg-[var(--color-white)] py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-primary)]/10">
              <PackageSearch
                size={22}
                className="text-[var(--color-primary)]"
              />
            </div>

            <div>
              <h1 className="tracking-tight text-2xl font-bold text-[var(--color-black)]">
                My Orders
              </h1>

              <p className="mt-0.5 text-sm text-[var(--color-muted-text)]">
                Manage and track vendor product orders
              </p>
            </div>
          </div>
        </div>

        {/* Summary stats - always for all orders, regardless of current page */}
        {/* <div className="grid grid-cols-1 gap-4 pb-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[var(--color-gray)] bg-[var(--color-white)] p-4">
            <p className="text-sm text-[var(--color-muted-text)]">
              Total Orders
            </p>
            <p className="mt-1 text-2xl font-bold text-[var(--color-black)]">
              {totalOrders}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-gray)] bg-[var(--color-white)] p-4">
            <p className="text-sm text-[var(--color-muted-text)]">Revenue</p>
            <p className="mt-1 text-2xl font-bold text-[var(--color-black)]">
              {formattedRevenue}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-gray)] bg-[var(--color-white)] p-4">
            <p className="text-sm text-[var(--color-muted-text)]">
              Total Completed
            </p>
            <p className="mt-1 text-2xl font-bold text-[var(--color-black)]">
              {totalCompleted}
            </p>
          </div>
        </div> */}

        <OrdersTable orders={orders} isLoading={isLoading} isError={isError} />

        {/* Pagination - outside the table */}
        {!isLoading && !isError && totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 py-4">
            <button
              onClick={handlePrev}
              disabled={currentPage === 1}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-gray)] text-[var(--color-black)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={18} />
            </button>

            <span className="text-sm font-medium text-[var(--color-black)]">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={handleNext}
              disabled={currentPage === totalPages}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-gray)] text-[var(--color-black)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </ContentWrapper>
  );
}
