import React from "react";
export default function StatusBadge({ status }) {
  const styles = {
    Approved: "text-[var(--color-primary)] ",
    Blocked: "text-[var(--color-black)] ",
    Rejected: "text-[var(--color-error)] ",
  };

  return (
    <span className={`py-1 rounded-full text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}
