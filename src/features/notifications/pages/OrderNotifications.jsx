import ContentWrapper from "@/components/shared/ContentWrapper";
import React from "react";
import { useVendorNotifications } from "../hooks/useNotifications";

const OrderNotifications = () => {
  const { notifications, isConnected } = useVendorNotifications();

  return (
    <div>
      <ContentWrapper>
        <div>
          <p>Status: {isConnected ? "🟢 Connected" : "🔴 Disconnected"}</p>

          {notifications.length === 0 ? (
            <p>No notifications yet.</p>
          ) : (
            <ul>
              {notifications.map((n, i) => (
                <li key={i}>{JSON.stringify(n)}</li>
              ))}
            </ul>
          )}
        </div>
      </ContentWrapper>
    </div>
  );
};

export default OrderNotifications;
