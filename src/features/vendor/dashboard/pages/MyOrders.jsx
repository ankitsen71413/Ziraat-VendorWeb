import React, { useMemo, useState } from "react";
import ContentWrapper from "@/components/shared/ContentWrapper";
import OrdersTable from "../components/OrdersTable";
import { PackageSearch } from "lucide-react";
import { useGetAllVendorOrders } from "../hooks/useAllVerdorOrders.hooks";

export default function MyOrders() {
  const vendorId = localStorage.getItem("vendor_id");

  const [currentPage, setCurrentPage] = useState(1);

  const payload = {
    pagination: {
      start: 0,
      totalItemCount: 0,
      number: 1000,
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
  };

  const { data, isLoading, isError } = useGetAllVendorOrders(payload);

  const orders =
    data?.items?.map((item) => ({
      id: item.id, // ✅ correct
      status: item.orderStatusString, // ✅ fix: use the string, e.g. "Shipping"
      customer: item.customerName,
      created: item.createdOn,
      total: item.orderTotal,
      totalString: item.orderTotalString,
    })) || [];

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

        <OrdersTable
          orders={orders}
          isLoading={isLoading}
          isError={isError}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={data?.numberOfPages || 1}
          totalRecords={data?.totalRecord || 0}
        />
      </div>
    </ContentWrapper>
  );
}
