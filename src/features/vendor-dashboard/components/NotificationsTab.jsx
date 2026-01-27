import { useState } from "react";
import Toggle from "@/components/shared/Toggle";

const NOTIFICATIONS = [
  {
    key: "email",
    title: "Email Notifications",
    description: "Receive important updates and account activity via email",
  },
  {
    key: "sms",
    title: "SMS Alerts",
    description: "Get critical alerts directly on your phone",
  },
  {
    key: "orders",
    title: "Order Updates",
    description: "Be notified when orders are placed or updated",
  },
  {
    key: "marketing",
    title: "Marketing Messages",
    description: "Receive promotions, tips, and product announcements",
  },
];

export default function NotificationsTab({ setUnsaved }) {
  const [notify, setNotify] = useState({
    email: true,
    sms: false,
    orders: true,
    marketing: false,
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h3 className="text-base font-semibold text-[var(--color-black)]">
          Notification Preferences
        </h3>
        <p className="text-sm text-[var(--color-black)] mt-1">
          Choose how you want to receive updates and alerts
        </p>
      </div>

      {/* Notification Cards */}
      <div className="space-y-4">
        {NOTIFICATIONS.map(({ key, title, description }) => (
          <div
            key={key}
            className="flex items-start justify-between gap-4 p-5 rounded-xl
            border border-[var(--color-gray)] bg-[var(--color-white)]
            hover:bg-[var(--color-black-hover)] transition"
          >
            {/* Text */}
            <div className="max-w-md">
              <p className="text-sm font-semibold text-[var(--color-black)]">
                {title}
              </p>
              <p className="text-xs text-[var(--color-black)] mt-1">
                {description}
              </p>
            </div>

            {/* Toggle */}
            <Toggle
              label=""
              value={notify[key]}
              onChange={() => {
                setNotify({ ...notify, [key]: !notify[key] });
                setUnsaved(true);
              }}
            />
          </div>
        ))}
      </div>

      {/* Footer hint */}
      <p className="text-xs text-[var(--color-primary)]">
        You can change these preferences at any time.
      </p>
    </div>
  );
}
