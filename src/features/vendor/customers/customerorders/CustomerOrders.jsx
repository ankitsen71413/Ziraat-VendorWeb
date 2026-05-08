import React from "react";
import CustomerOrdersTable from "./components/CustomerOrdersTable";
import OrdersSummary from "./components/OrdersSummary";
import { staticOrders } from "./components/CustomerOrdersTable"; // export it from there
import CustomerSettlements from "./components/CustomerSettlements";

const CustomerOrders = () => {
  // Replace staticOrders with your API state later
  const orders = staticOrders;

  return (
    <div
      className="min-h-screen p-4"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <OrdersSummary orders={orders} />
      <CustomerOrdersTable orders={orders} />
      <CustomerSettlements />
    </div>
  );
};

export default CustomerOrders;
