import React from "react";
import CustomerOrdersTable from "../components/components/CustomerOrdersTable";
import OrdersSummary from "../components/components/OrdersSummary";
import CustomerSettlements from "../components/components/CustomerSettlements";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

import {
  useGetNotificationToken,
  useSendNotification,
} from "../hooks/usenotificationhooks";
import {
  useGetAllSettlements,
  useAddSettlement,
  useGetCustomerCreditOrders,
  useUpdateCustomerBalance,
} from "../hooks/usecustomerhooks";
import { toast } from "react-toastify";
import ContentWrapper from "@/components/shared/ContentWrapper";

const CustomerOrders = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const customerId = state?.customerId;

  // ── API calls ──────────────────────────────────────────────
  const { data: settlementData, isLoading: settlementsLoading } =
    useGetAllSettlements(customerId);

  const { data: customerOrdersData, isLoading: ordersLoading } =
    useGetCustomerCreditOrders(customerId);

  const { mutate: addSettlementMutate } = useAddSettlement(customerId);

  // ── Silent balance updater ─────────────────────────────────
  const { mutate: updateBalanceMutate } = useUpdateCustomerBalance();

  // ── Derived data ───────────────────────────────────────────
  const settlementSummary = settlementData?.getSettlementSummary || {};

  const settlements = settlementSummary?.settlementHistory || [];
  const orders = customerOrdersData?.orders || [];

  const totalAmount = settlementSummary?.totalAmount ?? 0;
  const remainingAmount = settlementSummary?.remainingAmount ?? 0;
  const totalOrders = settlementSummary?.totalOrders ?? 0;

  // ── Notification hooks ─────────────────────────────────────
  const { refetch: fetchToken } = useGetNotificationToken({ enabled: false });
  const { mutate: sendNotification } = useSendNotification();

  // ── Add settlement handler ─────────────────────────────────
  const handleAddSettlement = (formData) => {
    const vendorId = Number(localStorage.getItem("vendor_id"));

    const payload = {
      vendorId,
      customerId: Number(customerId),
      amountPaid: formData.amount,
      paymentMethod: [
        {
          cash: formData.method === "Cash" ? formData.amount : 0,
          online: formData.method === "UPI" ? formData.amount : 0,
          cheque: formData.method === "Cheque" ? formData.amount : 0,
          transactionId: formData.transactionId || "",
        },
      ],
      date: new Date(formData.date).toISOString(),
      settlementReminderDate: new Date(formData.reminderDate).toISOString(),
      note: formData.note || "",
    };

    addSettlementMutate(payload, {
      onSuccess: () => {
        toast.success("Settlement recorded successfully");

        // ── Silently call update balance right after settlement is added ──
        updateBalanceMutate(
          {
            vendorId,
            payload: {
              customerId: Number(customerId),
              currentBalance: remainingAmount - formData.amount, // ← remaining after this payment
            },
          },
          {
            onError: () => {}, // suppress any error — silent
          },
        );
      },
      onError: () => toast.error("Failed to record settlement"),
    });
  };

  // ── Send reminder notification ─────────────────────────────
  const handleSendReminder = async (payload) => {
    try {
      const { data: tokenData } = await fetchToken();
      const token = tokenData?.tokens?.[0]?.token;

      if (!token) {
        toast.error("No notification token found for this customer.");
        return;
      }

      const remaining = Number(payload?.data?.remainingAmount);
      const message = `You have a pending payment of ₹${remaining.toLocaleString(
        "en-IN",
      )} for Order #ORD-2026. Kindly clear the dues at the earliest.`;

      sendNotification(
        {
          token,
          notification: { title: "Payment Reminder", body: message },
          title: "Payment Reminder",
          body: message,
          data: {
            type: "settlement_reminder",
            orderId: "ORD-2026",
            remainingAmount: String(remaining),
          },
        },
        {
          onSuccess: () => toast.success("Reminder sent successfully"),
          onError: (error) => {
            toast.error(
              error?.response?.data?.message ||
                "Failed to send reminder notification",
            );
          },
        },
      );
    } catch (error) {
      toast.error("Something went wrong while sending reminder.");
    }
  };

  if (!customerId) {
    return (
      <ContentWrapper>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-[var(--color-muted-text)] mb-4">
              No customer selected.
            </p>
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white"
            >
              <ArrowLeft size={15} /> Go Back
            </button>
          </div>
        </div>
      </ContentWrapper>
    );
  }

  return (
    <ContentWrapper>
      <div
        className="min-h-screen w-full px-3 sm:px-4 md:px-5 lg:px-6 py-4"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-5 md:mb-7">
          <div>
            <h1 className="text-[20px] sm:text-[22px] md:text-[26px] font-bold text-[var(--color-black)] leading-tight break-words">
              Customer Credit Order's Dashboard
            </h1>
            <p className="text-[12px] sm:text-[13px] md:text-[14px] text-[var(--color-muted-text)] mt-1 leading-relaxed max-w-[800px]">
              Check out the details of your customer's credit orders and manage
              them effectively.
            </p>
          </div>
        </div>

        {/* Summary — passes real orders for stat counts */}
        <div className="mb-4 md:mb-5">
          <OrdersSummary
            orders={orders}
            totalAmount={totalAmount}
            remainingAmount={remainingAmount}
            totalOrders={totalOrders}
            isLoading={ordersLoading}
          />
        </div>

        {/* Settlements */}
        <div className="mb-4 md:mb-5 overflow-hidden">
          <CustomerSettlements
            onSendReminder={handleSendReminder}
            onAddSettlement={handleAddSettlement}
            totalAmount={totalAmount}
            remainingAmount={remainingAmount}
            settlements={settlements}
            isLoading={settlementsLoading}
          />
        </div>

        {/* Settlement History */}
        {/* <div className="mb-4 md:mb-5 overflow-hidden">
          <SettlementHistory
            settlements={settlements}
            orderTotal={totalAmount}
            isLoading={settlementsLoading}
          />
        </div> */}

        {/* Orders Table */}
        <div id="customer-orders-table" className="w-full overflow-hidden">
          <CustomerOrdersTable
            orders={orders}
            isLoading={ordersLoading}
            customerId={customerId}
          />
        </div>
      </div>
    </ContentWrapper>
  );
};

export default CustomerOrders;
