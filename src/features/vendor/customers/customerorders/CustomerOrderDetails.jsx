import ContentWrapper from "@/components/shared/ContentWrapper";
import { ArrowLeft } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const order = {
  id: 492,
  customerId: 20125,
  customerName: "Sahil",
  customerEmail: "7780923675@handicraft.com",
  createdOn: "2026-05-04T06:15:08.9537519+00:00",
  orderStatusString: "Complete",
  orderStatus: 70,
  subtotal: 12.73,
  discountAmount: 13.0,
  subTotalWithDiscount: 12.73,
  taxAmount: 1.27,
  shippingAmount: 0.0,
  orderTotal: 1.0,
  shippingMethod: "Free",
  paymentMethod: "CashOnDelivery",
  paymentFeeAmount: 0.0,
  subtotalString: "$12.73",
  discountAmountString: "$13.00",
  subtotalWithDiscountString: "$12.73",
  taxAmountString: "$1.27",
  shippingAmountString: "$0.00",
  paymentFeeAmountString: "$0.00",
  orderTotalString: "$1.00",

  shippingAddress: {
    contactName: "Aaqib Bhat",
    phone: "9906999999",
    addressLine1: "srinagar",
    addressLine2:
      "Srinagar, srinagar, Jammu and Kashmir, 190001",
    districtName: "Srinagar",
    zipCode: "190001",
    stateOrProvinceName: "Jammu and Kashmir",
    cityName: "srinagar",
  },

  orderItems: [
    {
      id: 634,
      productId: 76,
      productName: "Octagonal Brass Tray",

      productImage:
        "https://codestrixstorage.blob.core.windows.net/handicraftcontainer/1b900a50-46fc-4053-9d1a-443331ed44df.png",

      productPrice: 12.73,
      quantity: 1,
      taxAmount: 1.27,
      taxPercent: 10.0,
      discountAmount: 13.0,
      total: 12.73,
      rowTotal: 1.0,

      productPriceString: "$12.73",
      discountAmountString: "$13.00",
      taxAmountString: "$1.27",
      rowTotalString: "$1.00",

      variationOptions: [],
    },
  ],

  orderNote: null,
};

const formatDate = (iso) => {
  const d = new Date(iso);

  return (
    d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }) +
    ` · ${d.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    })}`
  );
};

const formatPayment = (str) =>
  str.replace(/([A-Z])/g, " $1").trim();

const statusColor = (s) => {
  const map = {
    Complete: {
      bg: "bg-[var(--color-primary-light)]",
      text: "text-[var(--color-primary)]",
      dot: "bg-[var(--color-primary)]",
    },

    Pending: {
      bg: "bg-[var(--color-secondary-light)]",
      text: "text-[var(--color-secondary)]",
      dot: "bg-[var(--color-secondary)]",
    },

    Processing: {
      bg: "bg-[var(--color-muted)]",
      text: "text-[var(--color-black)]",
      dot: "bg-[var(--color-primary)]",
    },

    Cancelled: {
      bg: "bg-[var(--color-muted)]",
      text: "text-[var(--color-black)]",
      dot: "bg-[var(--color-black)]",
    },

    Shipped: {
      bg: "bg-[var(--color-primary-light)]",
      text: "text-[var(--color-primary)]",
      dot: "bg-[var(--color-primary)]",
    },
  };

  return (
    map[s] || {
      bg: "bg-[var(--color-muted)]",
      text: "text-[var(--color-black)]",
      dot: "bg-[var(--color-border)]",
    }
  );
};

const CustomerOrderDetails = () => {
  const navigate = useNavigate();

  const sc = statusColor(order.orderStatusString);

  const addr = order.shippingAddress;

  return (
    <ContentWrapper>
      <div
        className="min-h-screen pb-10"
        style={{
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        {/* HEADER */}

        <div className="flex flex-wrap items-center gap-4 mb-6">
        <button
  onClick={() => navigate(-1)}
  className="w-11 h-11 rounded-xl border border-[var(--color-border)] bg-[var(--color-white)] flex items-center justify-center hover:bg-[var(--color-muted)] transition"
>
  <ArrowLeft size={20} strokeWidth={2.2} />
</button>
          <div>
            <h1 className="text-[22px] font-semibold text-[var(--color-black)]">
              Order #{order.id}
            </h1>

            <p className="text-[12px] text-[var(--color-text-secondary)] mt-1">
              {formatDate(order.createdOn)}
            </p>
          </div>

          <div className="ml-auto">
            <span
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[12px] font-medium ${sc.bg} ${sc.text}`}
            >
              <span
                className={`w-2 h-2 rounded-full ${sc.dot}`}
              />

              {order.orderStatusString}
            </span>
          </div>
        </div>

        {/* MAIN LAYOUT */}

        <div className="grid grid-cols-1 xl:grid-cols-[1.4fr_0.7fr] gap-6 items-start">
          {/* LEFT SIDE */}

          <div className="space-y-5">
            {/* ORDER ITEMS */}

            <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-[var(--color-border)]">
                <h2 className="text-[18px] font-semibold text-[var(--color-black)]">
                  Order Items
                </h2>
              </div>

              {order.orderItems.map((item) => (
                <div
                  key={item.id}
                  className="p-5 border-b border-[var(--color-border)] last:border-b-0"
                >
                  <div className="flex flex-col md:flex-row gap-5">
                    {/* IMAGE */}

                    <div className="w-full md:w-[170px] flex-shrink-0">
                      <div className="border border-[var(--color-border)] rounded-xl overflow-hidden bg-[var(--color-white)]">
                        <img
                          src={item.productImage}
                          alt={item.productName}
                          className="w-full h-[170px] object-cover"
                        />
                      </div>
                    </div>

                    {/* DETAILS */}

                    <div className="flex-1">
                      <h2 className="text-[18px] font-semibold text-[var(--color-black)] leading-snug">
                        {item.productName}
                      </h2>

                      <div className="mt-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[13px] text-[var(--color-text-secondary)]">
                            Price
                          </span>

                          <span className="text-[14px] font-medium text-[var(--color-black)]">
                            {item.productPriceString}
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-[13px] text-[var(--color-text-secondary)]">
                            Quantity
                          </span>

                          <span className="text-[14px] font-medium text-[var(--color-black)]">
                            {item.quantity}
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-[13px] text-[var(--color-text-secondary)]">
                            Discount
                          </span>

                          <span className="text-[14px] font-medium text-[var(--color-secondary)]">
                            −{item.discountAmountString}
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-[13px] text-[var(--color-text-secondary)]">
                            Tax ({item.taxPercent}%)
                          </span>

                          <span className="text-[14px] font-medium text-[var(--color-black)]">
                            {item.taxAmountString}
                          </span>
                        </div>
                      </div>

                      {/* STATUS */}

                      <div className="mt-5 flex items-center gap-2">
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${sc.dot}`}
                        />

                        <span className="text-[13px] font-medium text-[var(--color-black)]">
                          {order.orderStatusString}
                        </span>
                      </div>

                      <p className="text-[12px] text-[var(--color-text-secondary)] mt-1">
                        Ordered on {formatDate(order.createdOn)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* SHIPPING + PAYMENT */}

            <div className="grid md:grid-cols-2 gap-5">
              {/* SHIPPING */}

              <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-2xl p-5">
                <h2 className="text-[16px] font-semibold text-[var(--color-black)] mb-4">
                  Shipping Address
                </h2>

                <div className="space-y-2">
                  <p className="text-[14px] font-semibold text-[var(--color-black)]">
                    {addr.contactName}
                  </p>

                  <p className="text-[13px] text-[var(--color-text-secondary)] leading-6">
                    {addr.addressLine1}
                    <br />

                    {addr.cityName}, {addr.districtName}
                    <br />

                    {addr.stateOrProvinceName} - {addr.zipCode}
                  </p>

                  <p className="text-[13px] text-[var(--color-black)]">
                    Phone: {addr.phone}
                  </p>
                </div>
              </div>

              {/* PAYMENT */}

              <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-2xl p-5">
                <h2 className="text-[16px] font-semibold text-[var(--color-black)] mb-4">
                  Payment Information
                </h2>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-[var(--color-text-secondary)]">
                      Payment Method
                    </span>

                    <span className="text-[13px] font-medium text-[var(--color-black)]">
                      {formatPayment(order.paymentMethod)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-[var(--color-text-secondary)]">
                      Shipping
                    </span>

                    <span className="text-[13px] font-medium text-[var(--color-black)]">
                      {order.shippingMethod}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[13px] text-[var(--color-text-secondary)]">
                      Payment Fee
                    </span>

                    <span className="text-[13px] font-medium text-[var(--color-black)]">
                      {order.paymentFeeAmountString}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}

          <div className="sticky top-5">
            <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-2xl p-6">
              <h2 className="text-[18px] font-semibold text-[var(--color-black)] mb-5">
                Order Summary
              </h2>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[var(--color-text-secondary)]">
                    Items Subtotal
                  </span>

                  <span className="text-[14px] font-medium text-[var(--color-black)]">
                    {order.subtotalString}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[var(--color-text-secondary)]">
                    Discount
                  </span>

                  <span className="text-[14px] font-medium text-[var(--color-secondary)]">
                    −{order.discountAmountString}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[var(--color-text-secondary)]">
                    Tax
                  </span>

                  <span className="text-[14px] font-medium text-[var(--color-black)]">
                    {order.taxAmountString}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[14px] text-[var(--color-text-secondary)]">
                    Shipping
                  </span>

                  <span className="text-[14px] font-medium text-[var(--color-black)]">
                    {order.shippingAmountString}
                  </span>
                </div>

                <div className="border-t border-[var(--color-border)] pt-4 flex items-center justify-between">
                  <span className="text-[18px] font-semibold text-[var(--color-black)]">
                    Order Total
                  </span>

                  <span className="text-[22px] font-bold text-[var(--color-primary)]">
                    {order.orderTotalString}
                  </span>
                </div>
              </div>

              <button className="w-full mt-6 h-11 rounded-xl bg-[var(--color-primary)] text-[var(--color-white)] text-[14px] font-medium hover:bg-[var(--color-primary-hover)] transition">
                Download Invoice
              </button>
            </div>
          </div>
        </div>
      </div>
    </ContentWrapper>
  );
};

export default CustomerOrderDetails;