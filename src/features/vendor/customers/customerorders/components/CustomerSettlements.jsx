import FormNumberInput from "@/components/shared/custom-inputs/FormPhoneInput";
import React, { useState } from "react";

import {
  useForm,
  FormProvider,
} from "react-hook-form";

const ORDER_TOTAL = 12690;

const initialSettlements = [
  {
    id: "S-001",
    date: "2026-05-01",
    amount: 5000,
    method: "Cash",
    transactionId: "",
    note: "First advance payment",
  },
  {
    id: "S-002",
    date: "2026-05-04",
    amount: 3000,
    method: "UPI",
    transactionId: "UPI45896321",
    note: "Second instalment",
  },
  {
    id: "S-003",
    date: "2026-05-06",
    amount: 1500,
    method: "Bank Transfer",
    transactionId: "BNK78451236",
    note: "",
  },
];

const PAYMENT_METHODS = [
  "Cash",
  "UPI",
  "Bank Transfer",
  "Card",
  "Cheque",
];

const fmt = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

const getStatus = (collected, total) => {
  if (collected <= 0)
    return {
      label: "Unsettled",
      cls: "bg-red-100 text-red-600",
    };

  if (collected >= total)
    return {
      label: "Fully Settled",
      cls: "bg-green-100 text-green-600",
    };

  return {
    label: "Partially Settled",
    cls: "bg-orange-100 text-orange-500",
  };
};

const methodBadgeColor = (m) => {
  const map = {
    Cash: "bg-green-100 text-green-600",
    UPI: "bg-blue-100 text-blue-600",
    "Bank Transfer": "bg-purple-100 text-purple-600",
    Card: "bg-teal-100 text-teal-600",
    Cheque: "bg-orange-100 text-orange-500",
  };

  return map[m] || "bg-gray-100 text-gray-600";
};

const StatCard = ({
  label,
  value,
  sub,
  valueColor = "text-gray-900",
}) => (
  <div className="border border-gray-200 rounded-lg p-4 bg-white">
    <div className="text-xs text-gray-500 font-medium mb-1">
      {label}
    </div>

    <div className={`text-lg font-semibold ${valueColor}`}>
      {value}
    </div>

    {sub && (
      <div className="text-[11px] text-gray-400 mt-1">
        {sub}
      </div>
    )}
  </div>
);

const SectionLabel = ({ title }) => (
  <h2 className="text-sm font-semibold text-gray-700 mb-4">
    {title}
  </h2>
);

const CustomerSettlements = () => {
  const [settlements, setSettlements] =
    useState(initialSettlements);

  const [error, setError] = useState("");

  const methods = useForm({
    defaultValues: {
      amount: "",
      method: "Cash",
      transactionId: "",
      date: new Date().toISOString().split("T")[0],
      note: "",
    },
  });

  const {
    watch,
    setValue,
    getValues,
    reset,
  } = methods;

  const form = watch();

  const totalCollected = settlements.reduce(
    (s, e) => s + e.amount,
    0,
  );

  const remaining = Math.max(
    0,
    ORDER_TOTAL - totalCollected,
  );

  const refunded = 0;

  const pct = Math.min(
    100,
    Math.round((totalCollected / ORDER_TOTAL) * 100),
  );

  const status = getStatus(
    totalCollected,
    ORDER_TOTAL,
  );

  let running = ORDER_TOTAL;

  const rows = settlements.map((s) => {
    running -= s.amount;

    return {
      ...s,
      balanceAfter: running,
    };
  });

  const handleAdd = () => {
    const values = getValues();

    const amt = parseFloat(values.amount);

    if (!amt || amt <= 0)
      return setError("Enter a valid amount.");

    if (amt > remaining)
      return setError(
        `Amount exceeds remaining balance of ${fmt(
          remaining,
        )}.`,
      );

    setError("");

    const newEntry = {
      id: `S-${String(
        settlements.length + 1,
      ).padStart(3, "0")}`,
      date: values.date,
      amount: amt,
      method: values.method,
      transactionId: values.transactionId,
      note: values.note,
    };

    setSettlements((prev) => [...prev, newEntry]);

    reset({
      amount: "",
      method: "Cash",
      transactionId: "",
      date: new Date().toISOString().split("T")[0],
      note: "",
    });
  };

  return (
    <FormProvider {...methods}>
      <div
        className="mt-4 space-y-4"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* Settlement Summary */}
          <div className="border border-gray-300 rounded-xl p-4 bg-white">
            <div className="flex items-center justify-between mb-4">
              <SectionLabel title="Settlement Summary" />

              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${status.cls}`}
              >
                {status.label}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <StatCard
                label="Order Total"
                value={fmt(ORDER_TOTAL)}
                sub={`${settlements.length} entries`}
                valueColor="text-green-600"
              />

              <StatCard
                label="Collected"
                value={fmt(totalCollected)}
                sub="received"
                valueColor="text-green-600"
              />

              <StatCard
                label="Remaining"
                value={fmt(remaining)}
                sub="pending"
                valueColor="text-orange-500"
              />

              <StatCard
                label="Refunded"
                value={fmt(refunded)}
                sub="no refunds"
                valueColor="text-red-500"
              />
            </div>

            {/* Progress */}
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Collection Progress
                </span>

                <span className="text-sm font-semibold text-green-600">
                  {pct}%
                </span>
              </div>

              <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gray-700 h-2 rounded-full"
                  style={{ width: `${pct}%` }}
                />
              </div>

              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-gray-500">
                  {fmt(totalCollected)} collected
                </span>

                <span className="text-xs text-gray-500">
                  {fmt(remaining)} remaining
                </span>
              </div>
            </div>
          </div>

          {/* Record Settlement */}
          <div className="border border-gray-300 rounded-xl p-4 bg-white">
            <SectionLabel title="Record Settlement" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">

              {/* Amount */}
              <FormNumberInput
                name="amount"
                label="Amount"
                type="price"
                required
                errors={null}
                placeholder="0.00"
              />

              {/* Payment Method */}
              <div>
                <label className="text-sm font-medium text-black mb-1 block">
                  Payment Method
                </label>

                <select
                  value={form.method}
                  onChange={(e) =>
                    setValue("method", e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-[10px] px-3 text-[16px] outline-none"
                  style={{ height: 52 }}
                >
                  {PAYMENT_METHODS.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Transaction ID Field */}
            {form.method !== "Cash" &&
              form.method !== "COD" && (
                <div className="mb-3 border border-gray-200 rounded-xl p-3 bg-gray-50">

                  <FormNumberInput
                    name="transactionId"
                    label="Transaction ID"
                    type="text"
                    required={false}
                    errors={null}
                    placeholder="Enter transaction id"
                  />
                </div>
              )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">

              {/* Date */}
              <FormNumberInput
                name="date"
                label="Date"
                type="text"
                required
                errors={null}
                placeholder="YYYY-MM-DD"
              />

              {/* Note */}
              <FormNumberInput
                name="note"
                label="Note"
                type="text"
                required={false}
                errors={null}
                placeholder="optional note"
              />
            </div>

            {error && (
              <p className="text-sm text-red-500 mb-3">
                {error}
              </p>
            )}

            <button
              onClick={handleAdd}
              className="w-full bg-gray-800 hover:bg-black text-white py-2.5 rounded-lg text-sm font-medium"
            >
              Record Settlement
            </button>
          </div>
        </div>

        {/* Settlement History */}
        <div className="border border-gray-300 rounded-xl bg-white overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
            <h2 className="text-sm font-semibold text-gray-700">
              Settlement History
            </h2>

            <span className="text-xs text-gray-500">
              {settlements.length} entries
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px]">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  {[
                    "#",
                    "Date",
                    "Amount",
                    "Transaction ID",
                    "Method",
                    "Balance",
                    "Note",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-3 text-xs font-semibold text-gray-500"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-gray-100 last:border-b-0"
                  >
                    <td className="px-4 py-3 text-sm font-medium text-gray-700">
                      {row.id}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">
                      {new Date(row.date).toLocaleDateString(
                        "en-IN",
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        },
                      )}
                    </td>

                    <td className="px-4 py-3 text-sm font-semibold text-green-600">
                      {fmt(row.amount)}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-700">
                      {row.transactionId || "—"}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${methodBadgeColor(
                          row.method,
                        )}`}
                      >
                        {row.method}
                      </span>
                    </td>

                    <td
                      className={`px-4 py-3 text-sm font-medium ${
                        row.balanceAfter <= 0
                          ? "text-green-600"
                          : "text-orange-500"
                      }`}
                    >
                      {row.balanceAfter <= 0
                        ? "Cleared"
                        : fmt(row.balanceAfter)}
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-500">
                      {row.note || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </FormProvider>
  );
};

export default CustomerSettlements;