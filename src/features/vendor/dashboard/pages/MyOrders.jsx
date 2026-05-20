import React, { useState } from "react";
import ContentWrapper from "@/components/shared/ContentWrapper";
import OrdersTable from "../components/OrdersTable";
import { PackageSearch } from "lucide-react";
import { useGetAllVendorOrders } from "../hooks/useAllVerdorOrders.hooks";

const INITIAL_PRODUCTS = [
  { id: 1, status: "in" },
  { id: 2, status: "limited" },
  { id: 3, status: "out" },
  { id: 4, status: "in" },
  { id: 5, status: "in" },
  { id: 6, status: "limited" },
];

function StatCard({ label, value, sub, subColor, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`text-left p-4 rounded-2xl border transition-all duration-150 w-full
      border-[var(--color-gray)] bg-[var(--color-white)]`}
    >
      <p className="text-xs font-medium text-[var(--color-black)] mb-1">
        {label}
      </p>

      <p className="text-2xl font-bold text-[var(--color-black)]">{value}</p>

      <p className={`text-xs mt-1 font-medium ${subColor}`}>{sub}</p>
    </button>
  );
}

export default function MyOrders() {
  const [products] = useState(INITIAL_PRODUCTS);
  const [status, setStatus] = useState("all");

  const countSt = (s) =>
    products.filter((p) => s === "all" || p.status === s).length;
  const [payload, setPayload] = useState({
    pagination: {
      start: 0,
      totalItemCount: 10,
      number: 1,
      numberOfPages: 1,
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

  const { data, isLoading, error } = useGetAllVendorOrders(payload);

  if (isLoading) return <p>Loading...</p>;

  if (error) return <p>Error loading orders</p>;

  return (
    <ContentWrapper>
      <div className="min-h-screen">
        {/* Header */}
        <div className=" border-[var(--color-gray)] bg-[var(--color-white)] py-4">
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
        <OrdersTable />
      </div>
    </ContentWrapper>
  );
}
