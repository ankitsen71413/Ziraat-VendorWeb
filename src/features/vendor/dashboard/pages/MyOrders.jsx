import React, { useMemo, useState } from "react";
import ContentWrapper from "@/components/shared/ContentWrapper";
import OrdersTable from "../components/OrdersTable";
import { PackageSearch, ChevronLeft, ChevronRight } from "lucide-react";
import { useGetAllVendorOrders } from "../hooks/useAllVerdorOrders.hooks";

const PAGE_SIZE = 10;

export default function MyOrders() {
  const vendorId = localStorage.getItem("vendor_id");

  const [currentPage, setCurrentPage] = useState(1);

  const payload = useMemo(
    () => ({
      pagination: {
        start: (currentPage - 1) * PAGE_SIZE,
        totalItemCount: 0,
        number: PAGE_SIZE,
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
    }),
    [currentPage],
  );

  const { data, isLoading, isError } = useGetAllVendorOrders(payload);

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

        <OrdersTable orders={orders} isLoading={isLoading} isError={isError} />

        {/* Pagination - outside the table */}
        {!isLoading && !isError && totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 py-4">
            <button
              onClick={handlePrev}
              disabled={currentPage === 1}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-gray)] text-[var(--color-black)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={18} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium ${
                  page === currentPage
                    ? "bg-[var(--color-primary)] text-[var(--color-white)]"
                    : "text-[var(--color-black)] hover:bg-[var(--color-gray)]/30"
                }`}
              >
                {page}
              </button>
            ))}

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
