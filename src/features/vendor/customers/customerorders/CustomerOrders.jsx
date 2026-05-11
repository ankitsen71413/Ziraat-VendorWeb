import React from "react";
import CustomerOrdersTable from "./components/CustomerOrdersTable";
import OrdersSummary from "./components/OrdersSummary";
import { staticOrders } from "./components/CustomerOrdersTable";
import CustomerSettlements from "./components/CustomerSettlements";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CustomerOrders = () => {
  // Replace staticOrders with your API state later
  const orders = staticOrders;
  const navigate = useNavigate();

  return (

    <div
      className="min-h-screen p-4"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
          <div className="flex items-center gap-4 mb-7">
          <button
            onClick={() => navigate(-1)}
            className="w-11 h-11 rounded-2xl border border-[var(--color-border)] bg-[var(--color-white)] flex items-center justify-center text-[var(--color-black)] shadow-sm hover:bg-[var(--color-muted)] transition-all duration-300"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h1 className="text-[24px] md:text-[28px] font-bold text-[var(--color-black)] leading-tight">
              Order Details
            </h1>

            <p className="text-[13px] md:text-[14px] text-[var(--color-muted-text)] mt-1">
              Check out the details of your customer's orders and manage them effectively.
            </p>
          </div>
        </div>
      <OrdersSummary orders={orders} />
      <CustomerOrdersTable orders={orders} />
      <CustomerSettlements />
    </div>
  );
};

export default CustomerOrders;
