import React from "react";
import notificationsData from "@/data/notifications.json";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";

export default function Notifications() {
  const { alerts, recentNotifications } = notificationsData;

  const statusStyles = {
    active:
      "text-[var(--color-primary)] bg-[var(--color-black-hover)] border-[var(--color-gray)]",
    ready:
      "text-[var(--color-secondary)] bg-[var(--color-black-hover)] border-[var(--color-gray)]",
    warning:
      "text-[var(--color-secondary-hover)] bg-[var(--color-black-hover)] border-[var(--color-gray)]",
    critical:
      "text-[var(--color-error)] bg-[var(--color-black-hover)] border-[var(--color-gray)]",
    info:
      "text-[var(--color-black)] bg-[var(--color-black-hover)] border-[var(--color-gray)]",
  };

  return (
    <div className="p-3 sm:p-4 lg:p-6 space-y-6 sm:space-y-8">

     <VendorDashboardHeader title="Notifications Dashboard" description="Manage alerts and view recent notifications"/>

      {/* ALERT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="bg-[var(--color-white)] border border-[var(--color-gray)]
                       rounded-xl p-4 sm:p-5 shadow-sm hover:shadow-md transition
                       flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xs sm:text-sm font-semibold text-[var(--color-black)] mb-1">
                {alert.title}
              </h3>
              <p className="text-[10px] sm:text-xs text-[var(--color-black)]">
                {alert.description}
              </p>
            </div>

            <div className="mt-3 sm:mt-4">
              <span
                className={`inline-block px-2 sm:px-3 py-0.5 sm:py-1
                            text-[10px] sm:text-xs font-semibold
                            rounded-full border ${statusStyles[alert.status]}`}
              >
                {alert.status.toUpperCase()}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* RECENT NOTIFICATIONS */}
      <div
        className="bg-[var(--color-white)] border border-[var(--color-gray)]
                   rounded-xl sm:rounded-2xl shadow-sm p-4 sm:p-5"
      >
        <h3 className="text-xs sm:text-sm font-semibold text-[var(--color-primary)] mb-3 sm:mb-4">
          Recent Notifications
        </h3>

        <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
          {recentNotifications.map((note, i) => (
            <li key={i} className="flex items-start text-[var(--color-black)]">
              <span className="mr-2 text-[var(--color-secondary)]">•</span>
              {note}
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}
