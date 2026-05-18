import React from "react";
import CustomerOrdersTable from "./components/CustomerOrdersTable";
import OrdersSummary from "./components/OrdersSummary";
import { staticOrders } from "./components/CustomerOrdersTable";
import CustomerSettlements from "./components/CustomerSettlements";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import SettlementHistory from "./components/settlementHistory";
import {
  useGetNotificationToken,
  useSendNotification,
} from "../hooks/usenotificationhooks";
import { toast } from "react-toastify";

const CustomerOrders = () => {
  const orders = staticOrders;
  const navigate = useNavigate();

  // ─────────────────────────────────────────
  // Notification Hooks
  // fetch token manually on demand (disabled on mount)
  // ─────────────────────────────────────────
  const { refetch: fetchToken } = useGetNotificationToken({
    enabled: false,
  });
  const { mutate: sendNotification } = useSendNotification();

  // ─────────────────────────────────────────
  // Send Remind Settlement Notification
  // Step 1: fetch token → Step 2: send notification
  // ─────────────────────────────────────────
  const handleSendReminder = async (payload) => {
    try {
      const { data: tokenData } = await fetchToken();

      console.log("Token API response:", tokenData);

      const token = tokenData?.tokens?.[0]?.token;

      if (!token) {
        toast.error("No notification token found for this customer.");
        return;
      }

      const remainingAmount = Number(payload?.data?.remainingAmount);

      const message = `You have a pending payment of ₹${remainingAmount.toLocaleString(
        "en-IN",
      )} for Order #ORD-2026. Kindly clear the dues at the earliest.`;

      sendNotification(
        {
          token,
          notification: {
            title: "Payment Reminder",
            body: message,
          },
          title: "Payment Reminder",
          body: message,
          data: {
            type: "settlement_reminder",
            orderId: "ORD-2026",
            remainingAmount: String(remainingAmount),
          },
        },
        {
          onSuccess: () => {
            toast.success("Reminder sent successfully ");
          },
          onError: (error) => {
            console.error(error);
            toast.error(
              error?.response?.data?.message ||
                "Failed to send reminder notification",
            );
          },
        },
      );

      console.log("Notification sent with token:", token);
    } catch (error) {
      console.error("Failed to fetch token or send notification:", error);

      toast.error("Something went wrong while sending reminder.");
    }
  };

  return (
    <div
      className="min-h-screen p-4"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <div className="flex items-center gap-4 mb-7">
        {/* <button
          onClick={() => navigate(-1)}
          className="w-11 h-11 rounded-2xl border border-[var(--color-border)] bg-[var(--color-white)] flex items-center justify-center text-[var(--color-black)] shadow-sm hover:bg-[var(--color-muted)] transition-all duration-300"
        >
          <ArrowLeft size={18} />
        </button> */}

        <div>
          <h1 className="text-[22px] md:text-[26px] font-bold text-[var(--color-black)] leading-tight">
            Customer Order's Dashboard
          </h1>
          <p className="text-[13px] md:text-[14px] text-[var(--color-muted-text)] mt-1">
            Check out the details of your customer's orders and manage them
            effectively.
          </p>
        </div>
      </div>
      <OrdersSummary orders={orders} />
      <CustomerSettlements onSendReminder={handleSendReminder} />
      <SettlementHistory />
      <div id="customer-orders-table">
        <CustomerOrdersTable orders={orders} />
      </div>
    </div>
  );
};

export default CustomerOrders;
